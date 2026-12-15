"""
Genera los audios con voces neuronales de Azure Speech (licencia comercial)
para la app de inglés.

Requiere las variables de entorno AZURE_SPEECH_KEY y AZURE_SPEECH_REGION.

Uso (terminal abierta en esta carpeta):
    python generar_audios_azure.py        -> genera todo lo que falte o cambie
    python generar_audios_azure.py 5      -> PRUEBA: solo 5 audios, en audios_prueba/
                                             (no toca audios/ ni hechos)

No necesita instalar nada: usa solo la librería estándar de Python.
"""
import asyncio
import json
import os
import sys
import urllib.error
import urllib.request
from xml.sax.saxutils import escape

KEY = os.environ.get("AZURE_SPEECH_KEY")
REGION = os.environ.get("AZURE_SPEECH_REGION")
if not KEY or not REGION:
    print("Faltan las variables AZURE_SPEECH_KEY y AZURE_SPEECH_REGION.")
    print("Abre una PowerShell NUEVA y vuelve a probar.")
    sys.exit(1)

URL = f"https://{REGION}.tts.speech.microsoft.com/cognitiveservices/v1"
FORMATO = "audio-24khz-48kbitrate-mono-mp3"
CONCURRENCIA = 2  # sube a 4 si no salen errores 429

VOCES = {
    "gbF": "en-GB-SoniaNeural",
    "gbM": "en-GB-RyanNeural",
    "gbF2": "en-GB-LibbyNeural",
    "gbM2": "en-GB-ThomasNeural",
    "usF": "en-US-JennyNeural",
    "usM": "en-US-GuyNeural",
    "ieF": "en-IE-EmilyNeural",
    "ieM": "en-IE-ConnorNeural",
    "auF": "en-AU-NatashaNeural",
    "auM": "en-AU-WilliamNeural",
    "esF": "es-ES-ElviraNeural",
    "esM": "es-ES-AlvaroNeural",
}

BASE = os.path.dirname(os.path.abspath(__file__))
MANIFEST = os.path.join(BASE, "audios", "manifest.json")
LIMITE = int(sys.argv[1]) if len(sys.argv) > 1 else 0
AUD = os.path.join(BASE, "audios_prueba" if LIMITE else "audios")
# Fichero propio: así Azure regenera todo, aunque el hechos.json antiguo diga "hecho"
HECHOS = os.path.join(AUD, "hechos_azure.json")


class Limite(Exception):
    def __init__(self, espera):
        self.espera = espera


def pedir(texto, voz):
    lang = "-".join(voz.split("-")[:2])
    ssml = (
        f"<speak version='1.0' xml:lang='{lang}' "
        f"xmlns='http://www.w3.org/2001/10/synthesis'>"
        f"<voice name='{voz}'>{escape(texto)}</voice></speak>"
    )
    req = urllib.request.Request(
        URL,
        data=ssml.encode("utf-8"),
        headers={
            "Ocp-Apim-Subscription-Key": KEY,
            "Content-Type": "application/ssml+xml",
            "X-Microsoft-OutputFormat": FORMATO,
            "User-Agent": "generar_audios_azure",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.read()
    except urllib.error.HTTPError as ex:
        if ex.code == 429:
            raise Limite(int(ex.headers.get("Retry-After", "20")))
        detalle = ex.read().decode("utf-8", "ignore")[:200]
        raise RuntimeError(f"HTTP {ex.code}: {detalle}")


async def generar(sem, e, hechos, estado):
    ruta = os.path.join(AUD, e["id"] + ".mp3")
    async with sem:
        ultimo = None
        for intento in range(6):
            try:
                datos = await asyncio.to_thread(pedir, e["text"], VOCES[e["v"]])
                if not datos:
                    raise RuntimeError("respuesta vacía")
                tmp = ruta + ".tmp"
                with open(tmp, "wb") as f:
                    f.write(datos)
                os.replace(tmp, ruta)
                hechos[e["id"]] = e["v"] + "|" + e["text"]
                estado["ok"] += 1
                estado["chars"] += len(e["text"])
                print(f"  [{estado['ok'] + estado['mal']}/{estado['total']}] {e['id']}")
                return
            except Limite as lim:
                ultimo = "límite de peticiones (429)"
                await asyncio.sleep(lim.espera)
            except Exception as ex:
                ultimo = ex
                await asyncio.sleep(2 + 3 * intento)
        estado["mal"] += 1
        print(f"  ERROR en {e['id']}: {ultimo}")


async def main():
    os.makedirs(AUD, exist_ok=True)
    with open(MANIFEST, encoding="utf-8") as f:
        manifest = json.load(f)
    hechos = {}
    if os.path.exists(HECHOS):
        with open(HECHOS, encoding="utf-8") as f:
            hechos = json.load(f)
    pendientes = [
        e for e in manifest
        if not os.path.exists(os.path.join(AUD, e["id"] + ".mp3"))
        or hechos.get(e["id"]) != e["v"] + "|" + e["text"]
    ]
    if LIMITE:
        pendientes = pendientes[:LIMITE]
    chars = sum(len(e["text"]) for e in pendientes)
    print(f"{len(manifest)} audios en total; {len(pendientes)} por generar "
          f"({chars} caracteres).")
    if not pendientes:
        print("Todo está al día.")
        return
    estado = {"ok": 0, "mal": 0, "chars": 0, "total": len(pendientes)}
    sem = asyncio.Semaphore(CONCURRENCIA)
    try:
        await asyncio.gather(*(generar(sem, e, hechos, estado) for e in pendientes))
    finally:
        with open(HECHOS, "w", encoding="utf-8") as f:
            json.dump(hechos, f, ensure_ascii=False, indent=0)
    print(f"\nHecho: {estado['ok']} generados ({estado['chars']} caracteres), "
          f"{estado['mal']} con error.")
    if LIMITE:
        print(f"Prueba terminada. Escucha los mp3 de: {AUD}")
    elif estado["mal"]:
        print("Vuelve a ejecutar el script para reintentar los que fallaron.")


if __name__ == "__main__":
    asyncio.run(main())
