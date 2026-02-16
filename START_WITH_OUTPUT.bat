@echo off
cls
echo ========================================
echo Starting Next.js with Full Output
echo ========================================
echo.

echo Stopping any existing servers...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Clearing cache...
if exist .next rmdir /s /q .next 2>nul

echo.
echo Starting server...
echo.
echo WATCH FOR: "Ready in X seconds"
echo Then open: http://localhost:3000
echo.
echo ========================================
echo.

cd /d "%~dp0"
call npx next dev 2>&1

pause
