@echo off
cls
echo ========================================
echo Starting CogniveBharat Teach Server
echo ========================================
echo.
echo Clearing cache...
if exist .next rmdir /s /q .next
echo.
echo Starting Next.js development server...
echo.
echo Please wait, this may take 10-30 seconds...
echo.
echo Once you see "Ready", open: http://localhost:3000
echo.
echo ========================================
echo.

set NEXT_PRIVATE_SKIP_TURBO=1
call npm run dev

pause
