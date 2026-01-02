@echo off
REM ===================================================================
REM  MedMeeasy Medical Management System - Complete Startup Script
REM  Starts all three applications in separate PowerShell windows
REM ===================================================================

echo.
echo ========================================================
echo  Starting MedMeeasy Medical Management System
echo ========================================================
echo.

REM Check if PostgreSQL is running
echo [1/4] Checking PostgreSQL database...
powershell -Command "try { $null = New-Object System.Data.Odbc.OdbcConnection('Driver={PostgreSQL Unicode};Server=localhost;Port=5432;Database=medical_management_system;Uid=postgres;Pwd=btplindia;'); Write-Host 'PostgreSQL is running on port 5432' -ForegroundColor Green } catch { Write-Host 'ERROR: PostgreSQL is not running! Please start PostgreSQL first.' -ForegroundColor Red; exit 1 }"
if errorlevel 1 goto :error

echo.
echo [2/4] Starting Backend API (Spring Boot)...
echo    - URL: http://localhost:8081/api
echo    - Swagger: http://localhost:8081/api/swagger-ui.html
start "MedMeeasy Backend API" powershell -NoExit -Command "cd '%~dp0backend-api'; $env:JAVA_HOME='C:\Users\USER\.jdk\jdk-21.0.8'; Write-Host 'Starting Backend API...' -ForegroundColor Cyan; & 'C:\Users\USER\.maven\maven-3.9.11(1)\bin\mvn.cmd' spring-boot:run"

echo.
echo Waiting 20 seconds for backend to initialize...
timeout /t 20 /nobreak > nul

echo.
echo [3/4] Starting Patient App (React)...
echo    - URL: http://localhost:3000
start "MedMeeasy Patient App" powershell -NoExit -Command "cd '%~dp0patient-app'; Write-Host 'Starting Patient App...' -ForegroundColor Cyan; npm start"

echo.
echo Waiting 5 seconds before starting Management App...
timeout /t 5 /nobreak > nul

echo.
echo [4/4] Starting Management App (React)...
echo    - URL: http://localhost:3001
start "MedMeeasy Management App" powershell -NoExit -Command "cd '%~dp0management-app'; Write-Host 'Starting Management App...' -ForegroundColor Cyan; npm start"

echo.
echo ========================================================
echo  All applications are starting!
echo ========================================================
echo.
echo  Backend API:     http://localhost:8081/api
echo  Swagger UI:      http://localhost:8081/api/swagger-ui.html
echo  Patient App:     http://localhost:3000
echo  Management App:  http://localhost:3001
echo.
echo  Press any key to continue...
echo ========================================================
pause > nul
goto :end

:error
echo.
echo ========================================================
echo  STARTUP FAILED!
echo ========================================================
echo  Please ensure:
echo  1. PostgreSQL is running on port 5432
echo  2. Database 'medical_management_system' exists
echo  3. Java 21 is installed
echo  4. Node.js and npm are installed
echo ========================================================
pause
exit /b 1

:end
exit /b 0
