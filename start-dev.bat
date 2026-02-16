@echo off
echo Starting CogniveBharat Teach Development Servers...
echo.
echo Starting Frontend (Next.js)...
start "Frontend Server" cmd /k "npm run dev"
timeout /t 3 /nobreak >nul
echo.
echo Starting Backend (FastAPI)...
start "Backend Server" cmd /k "cd backend && uvicorn main:app --reload"
echo.
echo Both servers are starting...
echo Frontend: http://localhost:3000
echo Backend: http://localhost:8000
pause
