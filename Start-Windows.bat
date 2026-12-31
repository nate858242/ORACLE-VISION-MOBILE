@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto fallback
start "ORACLE local server" py -m http.server 8765 --bind 127.0.0.1
 goto open
:fallback
where python >nul 2>nul
if errorlevel 1 (echo Install Python from python.org and rerun this file.& pause & exit /b 1)
start "ORACLE local server" python -m http.server 8765 --bind 127.0.0.1
:open
timeout /t 2 /nobreak >nul
start "" http://localhost:8765/
