@echo off
title Smriti - AI Memory Assistant
color 0b

echo ===================================================
echo      SMRITI - AI COGNITIVE ASSISTANT STARTUP
echo ===================================================
echo.
echo Navigating to project folder...
cd /d "C:\Users\Navaneethakrishnan\WorkSpace\elderly"

echo.
echo Starting Vite development server...
echo The app will open in your default browser automatically.
echo.
echo ***************************************************
echo   KEEP THIS WINDOW OPEN WHILE USING THE APP
echo   Press Ctrl+C to stop the server when finished.
echo ***************************************************
echo.

:: Open the browser (it will load once the server is ready)
start "" "http://localhost:5173"

:: Start the Vite server
call npm run dev -- --host

pause
