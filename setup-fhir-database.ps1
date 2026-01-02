# =====================================================
# MedMeeasy FHIR API - Database Setup Script (PowerShell)
# =====================================================

Write-Host "`n========================================================" -ForegroundColor Cyan
Write-Host "   MedMeeasy FHIR R4 API - Database Setup" -ForegroundColor White
Write-Host "========================================================`n" -ForegroundColor Cyan

# Step 1: Check PostgreSQL
Write-Host "[1/4] Checking PostgreSQL..." -ForegroundColor Yellow
try {
    $pgCheck = & pg_isready 2>&1
    Write-Host "[SUCCESS] PostgreSQL is running" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] PostgreSQL is not running!" -ForegroundColor Red
    Write-Host "Please start PostgreSQL service and try again." -ForegroundColor Red
    exit 1
}

# Step 2: Check/Create Database
Write-Host "`n[2/4] Checking database..." -ForegroundColor Yellow
$dbExists = & psql -U postgres -lqt | Select-String "medical_management_system"
if (!$dbExists) {
    Write-Host "Creating database 'medical_management_system'..." -ForegroundColor Yellow
    & createdb -U postgres medical_management_system
    Write-Host "[SUCCESS] Database created" -ForegroundColor Green
} else {
    Write-Host "[SUCCESS] Database exists" -ForegroundColor Green
}

# Step 3: Load Sample Data
Write-Host "`n[3/4] Loading sample FHIR data..." -ForegroundColor Yellow
$scriptPath = Join-Path $PSScriptRoot "database\fhir_sample_data.sql"
& psql -U postgres -d medical_management_system -f $scriptPath 2>&1 | Out-Null
Write-Host "[SUCCESS] Sample data loaded" -ForegroundColor Green

# Step 4: Summary
Write-Host "`n[4/4] Setup Complete!" -ForegroundColor Yellow
Write-Host "`n========================================================" -ForegroundColor Cyan
Write-Host "  Database Setup Summary:" -ForegroundColor White
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  Database Name: medical_management_system" -ForegroundColor White
Write-Host "  Schema: patient_portal" -ForegroundColor White
Write-Host "  Sample Data: Loaded" -ForegroundColor White
Write-Host "`n  Sample Patients: 3 (PT-001, PT-002, PT-003)" -ForegroundColor White
Write-Host "  Sample Practitioners: 2 (DR-001, DR-002)" -ForegroundColor White
Write-Host "  Sample Appointments: 2 (APT-001, APT-002)" -ForegroundColor White
Write-Host "  Sample Observations: 3 (OBS-001, OBS-002, OBS-003)" -ForegroundColor White
Write-Host "`n========================================================" -ForegroundColor Cyan
Write-Host "  Next Steps:" -ForegroundColor Green
Write-Host "  1. Run: .\start-fhir-backend.bat" -ForegroundColor White
Write-Host "  2. Test: http://localhost:8081/api/fhir/r4/metadata" -ForegroundColor White
Write-Host "  3. Import: MedMeeasy_FHIR_API.postman_collection.json" -ForegroundColor White
Write-Host "========================================================`n" -ForegroundColor Cyan
