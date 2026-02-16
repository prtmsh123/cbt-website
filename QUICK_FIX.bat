@echo off
echo ========================================
echo Quick Fix - Starting Server
echo ========================================
echo.

echo Step 1: Stopping any existing servers...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Step 2: Clearing cache...
if exist .next rmdir /s /q .next 2>nul

echo Step 3: Starting server...
echo.
echo IMPORTANT: Wait 20-30 seconds for first compile!
echo.
echo You should see: "Ready in X seconds"
echo Then open: http://localhost:3000
echo.
echo ========================================
echo.

set NEXT_PRIVATE_SKIP_TURBO=1
call npm run dev

pause
