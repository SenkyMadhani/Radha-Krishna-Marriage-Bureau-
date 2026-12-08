@echo off
cd /d "%~dp0"
echo Radha Krishna Marriage Bureau - local preview
echo Open http://localhost:5500 in your browser. Press Ctrl+C to stop.
where py >nul 2>nul
if %errorlevel% equ 0 (
  py -m http.server 5500
) else (
  python -m http.server 5500
)
pause
