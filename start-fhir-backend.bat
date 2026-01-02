@echo off
REM =====================================================
REM MedMeeasy FHIR API - Database Setup and Backend Start
REM =====================================================

echo.
echo ========================================================
echo   MedMeeasy FHIR R4 API - Complete Setup
echo ========================================================
echo.

REM Check if PostgreSQL is running
echo [1/5] Checking PostgreSQL status...
pg_isready >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] PostgreSQL is not running!
    echo Please start PostgreSQL service and try again.
    pause
    exit /b 1
)
echo [SUCCESS] PostgreSQL is running

REM Navigate to backend directory
cd /d "%~dp0backend-api"

REM Check if database exists
echo.
echo [2/5] Checking database...
psql -U postgres -lqt | find "medical_management_system" >nul 2>&1
if %errorlevel% neq 0 (
    echo Database 'medical_management_system' not found. Creating...
    createdb -U postgres medical_management_system
    echo [SUCCESS] Database created
) else (
    echo [SUCCESS] Database exists
)

REM Run sample data script
echo.
echo [3/5] Loading sample FHIR data...
psql -U postgres -d medical_management_system -f ../database/fhir_sample_data.sql >nul 2>&1
if %errorlevel% equ 0 (
    echo [SUCCESS] Sample data loaded
) else (
    echo [WARNING] Sample data script had issues (this is OK if data already exists)
)

REM Clean and build project
echo.
echo [4/5] Building backend (Maven clean install)...
call mvn clean install -DskipTests
if %errorlevel% neq 0 (
    echo [ERROR] Build failed!
    pause
    exit /b 1
)
echo [SUCCESS] Build completed

REM Start the backend
echo.
echo [5/5] Starting FHIR API backend...
echo.
echo ========================================================
echo   FHIR API will be available at:
echo   http://localhost:8081/api/fhir/r4
echo.
echo   Swagger UI:
echo   http://localhost:8081/api/swagger-ui.html
echo.
echo   Capability Statement:
echo   http://localhost:8081/api/fhir/r4/metadata
echo ========================================================
echo.

call mvn spring-boot:run
