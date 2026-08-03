@echo off
setlocal
cd /d "%~dp0"
set TASK=MindQuest
echo ============================================
echo  MindQuest one-time setup
echo ============================================
echo.
schtasks /query /tn %TASK% >nul 2>&1
if %errorlevel% equ 0 (
  echo [1/2] Logon task "%TASK%" is already installed.
) else (
  schtasks /create /tn %TASK% /tr "wscript.exe \"%~dp0autostart.vbs\"" /sc onlogon /rl limited /f >nul
  if %errorlevel% equ 0 (
    echo [1/2] Logon task installed - MindQuest will start automatically at logon.
  ) else (
    echo [1/2] FAILED to install the task. Try running this file as Administrator.
  )
)
echo [2/2] Starting MindQuest now (http://localhost:3005) ...
wscript.exe "%~dp0autostart.vbs"
echo.
echo  MindQuest is starting. The watchdog keeps it alive automatically.
echo  From now on it starts with Windows and restarts if it ever crashes.
echo.
pause
