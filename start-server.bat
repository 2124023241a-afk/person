@echo off
setlocal
cd /d "%~dp0"
title MindQuest
set PORT=3005
set URL=http://localhost:%PORT%

echo ============================================
echo  MindQuest - local development server
echo  URL: %URL%
echo ============================================
echo.

echo [1/4] Checking if MindQuest is already running...
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'http://localhost:3005' -UseBasicParsing -TimeoutSec 2; if ($r.Content -match 'MindQuest') { exit 0 } else { exit 1 } } catch { exit 1 }"
if %errorlevel% equ 0 (
  echo Already running. Opening %URL% ...
  start "" "%URL%"
  exit /b 0
)

echo [2/4] Starting dev server on port %PORT% ...
start "MindQuest Dev Server" /min cmd /c "cd /d ""%~dp0"" && npm run dev"

echo [3/4] Waiting for the server to become ready (up to 60s)...
set /a tries=0
:wait
set /a tries+=1
if %tries% gtr 60 goto fail
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'http://localhost:3005' -UseBasicParsing -TimeoutSec 2; if ($r.Content -match 'MindQuest') { exit 0 } else { exit 1 } } catch { exit 1 }"
if not %errorlevel% equ 0 (
  timeout /t 1 /nobreak >nul
  goto wait
)

echo [4/4] Server is ready!
start "" "%URL%"
echo.
echo  MindQuest is running at %URL%
echo  To stop it, close the "MindQuest Dev Server" window.
echo.
pause
exit /b 0

:fail
echo.
echo  ERROR: MindQuest did not become ready within 60 seconds.
echo  Possible causes:
echo    - Port 3005 is already used by another program
echo    - npm install has not been run in this folder
echo    - There is a compilation error (check the "MindQuest Dev Server" window)
echo.
pause
exit /b 1
