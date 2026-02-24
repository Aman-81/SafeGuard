@echo off
echo ========================================
echo    SafeGuard - School Safety Platform
echo ========================================
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm start"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo Servers are starting...
echo Backend: http://localhost:3000
echo Frontend: http://localhost:5173
echo ========================================
echo.
echo Press any key to open the application in your browser...
pause > nul

start http://localhost:5173

echo.
echo Application opened! Close this window when done.
echo To stop servers, close the Backend and Frontend windows.
pause
