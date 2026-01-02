# Direct Pandoc Installation and Conversion Script
# This bypasses PATH issues by downloading portable Pandoc

$ErrorActionPreference = "Stop"
$pandocVersion = "3.8.2.1"
$pandocUrl = "https://github.com/jgm/pandoc/releases/download/$pandocVersion/pandoc-$pandocVersion-windows-x86_64.zip"
$tempDir = "$env:TEMP\pandoc-portable"
$pandocZip = "$tempDir\pandoc.zip"
$pandocExe = "$tempDir\pandoc-$pandocVersion\pandoc.exe"

Write-Host "Step 1: Downloading Pandoc portable version..." -ForegroundColor Cyan
if (!(Test-Path $tempDir)) { New-Item -ItemType Directory -Path $tempDir | Out-Null }

try {
    Invoke-WebRequest -Uri $pandocUrl -OutFile $pandocZip -UseBasicParsing
    Write-Host "Download complete." -ForegroundColor Green
} catch {
    Write-Host "Download failed. Trying alternative method..." -ForegroundColor Yellow
    # Alternative: Use existing winget installation but force reinstall
    winget uninstall --id JohnMacFarlane.Pandoc --silent
    winget install --id JohnMacFarlane.Pandoc -e --source winget --accept-source-agreements --accept-package-agreements
    Write-Host "Please restart PowerShell and run: pandoc Product-Requirements-Document.md -o Product-Requirements-Document.docx --from markdown --toc --number-sections" -ForegroundColor Yellow
    exit 0
}

Write-Host "Step 2: Extracting archive..." -ForegroundColor Cyan
Expand-Archive -Path $pandocZip -DestinationPath $tempDir -Force
Write-Host "Extraction complete." -ForegroundColor Green

Write-Host "Step 3: Running Pandoc conversion..." -ForegroundColor Cyan
$sourceFile = "Product-Requirements-Document.md"
$outputFile = "Product-Requirements-Document.docx"

if (!(Test-Path $sourceFile)) {
    Write-Host "Error: $sourceFile not found in current directory!" -ForegroundColor Red
    Write-Host "Current directory: $(Get-Location)" -ForegroundColor Yellow
    exit 1
}

& $pandocExe $sourceFile -o $outputFile --from markdown --toc --number-sections --metadata title="MedMeeasy PRD"

if (Test-Path $outputFile) {
    Write-Host "`nSUCCESS! Word document created: $outputFile" -ForegroundColor Green
    Write-Host "`nNext steps:" -ForegroundColor Cyan
    Write-Host "1. Open $outputFile in Microsoft Word" -ForegroundColor White
    Write-Host "2. Export Mermaid diagrams from https://mermaid.live as PNG" -ForegroundColor White
    Write-Host "3. Insert diagram images into the document" -ForegroundColor White
    Write-Host "4. Apply final formatting and branding" -ForegroundColor White
} else {
    Write-Host "`nConversion failed. Check errors above." -ForegroundColor Red
}

# Cleanup
Write-Host "`nCleaning up temporary files..." -ForegroundColor Cyan
Remove-Item $tempDir -Recurse -Force -ErrorAction SilentlyContinue
Write-Host "Done!" -ForegroundColor Green
