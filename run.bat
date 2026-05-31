@echo off
echo =========================================
echo Starting AI Job Portal Servers...
echo =========================================

echo 1. Starting Backend (Node.js API + Database)...
start "Backend API Server" cmd /k "cd server && npm install && npm run dev"

echo 2. Starting Frontend (React UI)...
start "Frontend Web Server" cmd /k "cd client && npm install && npm run dev"

echo Both servers are booting up in separate windows!
echo Once the frontend is ready, it will be available at: http://localhost:3000
echo.
pause
