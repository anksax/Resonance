@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Install Node.js 24 LTS from https://nodejs.org then run this again.
 pause
 exit /b 1
)
if not exist node_modules\.resonance-0.13 (
 echo Preparing Resonance 0.13 dependencies...
 call npm ci
 if errorlevel 1 goto failed
 echo ready>node_modules\.resonance-0.13
)
if not exist node_modules\electron\dist\electron.exe (
 echo Downloading the Electron desktop runtime. First launch needs internet.
 call node node_modules\electron\install.js
 if errorlevel 1 goto failed
)
echo Starting Resonance. Use Open files for immediate playback or Add music folder to index a library.
call npm start
if errorlevel 1 goto failed
exit /b 0
:failed
echo Resonance could not start. Copy the error above so it can be diagnosed.
pause
exit /b 1
