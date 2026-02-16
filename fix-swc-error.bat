@echo off
echo Fixing Next.js SWC Error...
echo.

echo Step 1: Removing node_modules and package-lock.json...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f package-lock.json
if exist .next rmdir /s /q .next

echo.
echo Step 2: Clearing npm cache...
call npm cache clean --force

echo.
echo Step 3: Reinstalling dependencies...
call npm install

echo.
echo Step 4: Verifying installation...
call npm list next

echo.
echo ========================================
echo Fix complete! Try running: npm run dev
echo ========================================
pause
