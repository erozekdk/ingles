@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Instalando o actualizando edge-tts...
python -m pip install --upgrade edge-tts
echo.
echo Generando audios...
python generar_audios.py
echo.
pause
