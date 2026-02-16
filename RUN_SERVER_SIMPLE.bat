@echo off
cls
echo ========================================
echo Starting Next.js Server (Simple Mode)
echo ========================================
echo.
echo This will start the server WITHOUT cross-env
echo.
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

cd /d "%~dp0"
call npm run dev

pause
