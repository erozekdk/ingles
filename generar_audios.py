"""
Genera los audios con voz realista (voces neuronales de Microsoft, gratis)
para la app de inglés.

Uso (en una terminal abierta en esta carpeta):
    pip install edge-tts
    python generar_audios.py

Solo crea los audios que faltan, o los que han cambiado de texto, así que
puedes ejecutarlo cada vez que llegue una entrega nueva. Necesita internet.
"""
import asyncio
import json
import os
import sys

try:
    import edge_tts
except ImportError:
    print("Falta el paquete edge-tts. Ejecuta primero:  pip install edge-tts")
    sys.exit(1)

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
AUD = os.path.join(BASE, "audios")
HECHOS = os.path.join(AUD, "hechos.json")


async def generar(sem, e, hechos, estado):
    ruta = os.path.join(AUD, e["id"] + ".mp3")
    async with sem:
        ultimo = None
        for intento in range(4):
            try:
                tmp = ruta + ".tmp"
                await edge_tts.Communicate(e["text"], VOCES[e["v"]]).save(tmp)
                os.replace(tmp, ruta)
                hechos[e["id"]] = e["v"] + "|" + e["text"]
                estado["ok"] += 1
                print(f"  [{estado['ok'] + estado['mal']}/{estado['total']}] {e['id']}")
                return
            except Exception as ex:  # red, límite de peticiones…
                ultimo = ex
                await asyncio.sleep(2 + 3 * intento)
        estado["mal"] += 1
        print(f"  ERROR en {e['id']}: {ultimo}")


async def main():
    with open(os.path.join(AUD, "manifest.json"), encoding="utf-8") as f:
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
    print(f"{len(manifest)} audios en total; {len(pendientes)} por generar.")
    if not pendientes:
        print("Todo está al día.")
        return
    estado = {"ok": 0, "mal": 0, "total": len(pendientes)}
    sem = asyncio.Semaphore(4)
    try:
        await asyncio.gather(*(generar(sem, e, hechos, estado) for e in pendientes))
    finally:
        with open(HECHOS, "w", encoding="utf-8") as f:
            json.dump(hechos, f, ensure_ascii=False, indent=0)
    print(f"\nHecho: {estado['ok']} generados, {estado['mal']} con error.")
    if estado["mal"]:
        print("Vuelve a ejecutar el script para reintentar los que fallaron.")


if __name__ == "__main__":
    asyncio.run(main())
