@echo off
echo ================================================================
echo  Stopping All Servers
echo ================================================================
echo.
echo Killing Flask processes on port 5000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do taskkill /PID %%a /F 2>nul
echo.
echo Killing Node processes on port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do taskkill /PID %%a /F 2>nul
echo.
echo ================================================================
echo  All servers stopped!
echo ================================================================
pause
