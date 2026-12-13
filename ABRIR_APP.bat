@echo off
cd /d "%~dp0"
echo Abriendo la app en http://localhost:8765  (no cierres esta ventana mientras la uses)
start "" http://localhost:8765/index.html
python -m http.server 8765
