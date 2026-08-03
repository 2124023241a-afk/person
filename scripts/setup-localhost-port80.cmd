@echo off
setlocal
echo ============================================
echo  Make "http://localhost" open MindQuest
echo  (port 80 -^> port 3005)
echo ============================================
net session >nul 2>&1
if %errorlevel% neq 0 (
  echo.
  echo  ERROR: Please right-click this file and choose "Run as administrator".
  pause
  exit /b 1
)
netsh interface portproxy add v4tov4 listenport=80 listenaddress=127.0.0.1 connectport=3005 connectaddress=127.0.0.1
netsh interface portproxy show v4tov4
echo.
echo  Done. Opening http://localhost ...
start "" "http://localhost"
echo.
echo  To undo later: netsh interface portproxy delete v4tov4 listenport=80 listenaddress=127.0.0.1
pause
