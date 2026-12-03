@echo off
setlocal
cd /d "%~dp0"
call npm ci
if errorlevel 1 goto failed
call npm test
if errorlevel 1 goto failed
call npm run build:win
if errorlevel 1 goto failed
echo Installer created in the dist folder.
pause
exit /b 0
:failed
echo Build failed. Read the error above.
pause
exit /b 1
