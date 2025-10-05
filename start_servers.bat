@echo off
echo ================================================================
echo  CRYPTO DETECTION SYSTEM - Flask + Next.js
echo ================================================================
echo.
echo Starting Flask Backend Server...
echo.
cd /d "%~dp0"
call venv\Scripts\activate.bat
start "Flask Backend" cmd /k "python flask_app.py"
echo.
echo Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak >nul
echo.
echo Starting Next.js Frontend Server...
echo.
cd nextjs-app
start "Next.js Frontend" cmd /k "npm run dev"
echo.
echo ================================================================
echo  Both servers are starting!
echo ================================================================
echo.
echo  Backend:  http://localhost:5000
echo  Frontend: http://localhost:3000
echo.
echo  Press any key to exit this window...
echo  (The servers will continue running in separate windows)
echo ================================================================
pause >nul
