@echo off
echo ========================================
echo CogniveBharat Teach - Quick Start
echo ========================================
echo.
echo This will start the FRONTEND server.
echo.
echo For BACKEND, open another terminal and run:
echo   cd backend
echo   pip install -r requirements.txt
echo   uvicorn main:app --reload
echo.
echo ========================================
echo.
pause
echo.
echo Starting Frontend Server...
echo.
npm run dev
