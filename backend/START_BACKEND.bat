@echo off
echo ========================================
echo CogniveBharat Teach - Backend Server
echo ========================================
echo.
echo Make sure you have:
echo 1. Created .env file with Gmail credentials
echo 2. Installed Python dependencies
echo.
echo ========================================
echo.
pause
echo.
echo Installing/Updating dependencies...
pip install -r requirements.txt
echo.
echo Starting Backend Server...
echo.
uvicorn main:app --reload
