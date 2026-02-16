@echo off
echo ========================================
echo Fixing All Next.js Errors
echo ========================================
echo.

echo Step 1: Removing node_modules and cache...
if exist node_modules rmdir /s /q node_modules
if exist .next rmdir /s /q .next
if exist package-lock.json del /f package-lock.json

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
echo Fix Complete!
echo.
echo Now run: npm run dev
echo ========================================
pause
