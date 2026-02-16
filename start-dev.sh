#!/bin/bash

echo "Starting CogniveBharat Teach Development Servers..."
echo ""
echo "Starting Frontend (Next.js)..."
npm run dev &
FRONTEND_PID=$!

sleep 3

echo ""
echo "Starting Backend (FastAPI)..."
cd backend
uvicorn main:app --reload &
BACKEND_PID=$!

echo ""
echo "Both servers are starting..."
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop both servers"

wait
