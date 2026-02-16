@echo off
cls
echo ========================================
echo Testing and Fixing Next.js Server
echo ========================================
echo.

echo Step 1: Stopping all Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Step 2: Clearing cache...
if exist .next rmdir /s /q .next 2>nul
echo Cache cleared.

echo Step 3: Testing Next.js installation...
call npx next --version
if errorlevel 1 (
    echo ERROR: Next.js not found!
    echo Installing...
    call npm install
    goto :end
)

echo.
echo Step 4: Starting server on port 3001...
echo.
echo IMPORTANT: Wait 30-60 seconds!
echo If you see "Ready", server is working!
echo Then open: http://localhost:3001
echo.
echo ========================================
echo.

call npx next dev -p 3001

:end
pause
