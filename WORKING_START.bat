@echo off
cls
echo ========================================
echo Starting Next.js Server (WORKING VERSION)
echo ========================================
echo.

echo Step 1: Stopping old processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Step 2: Clearing cache...
if exist .next rmdir /s /q .next 2>nul

echo Step 3: Starting server...
echo.
echo IMPORTANT: 
echo - Wait 30-60 seconds for first compile
echo - Look for "Ready in X seconds" message
echo - Then open: http://localhost:3000
echo.
echo ========================================
echo.

cd /d "%~dp0"

REM Use npx which handles Windows paths correctly
call npx --yes next dev

echo.
echo Server stopped.
pause
