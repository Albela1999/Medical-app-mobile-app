# Convert Executive Synopsis to Word
$ErrorActionPreference = "Stop"

$pandocVersion = "3.8.2.1"
$pandocUrl = "https://github.com/jgm/pandoc/releases/download/$pandocVersion/pandoc-$pandocVersion-windows-x86_64.zip"
$tempDir = "$env:TEMP\pandoc-portable"
$pandocZip = "$tempDir\pandoc.zip"
$pandocExe = "$tempDir\pandoc-$pandocVersion\pandoc.exe"

$sourceFile = "Executive-Synopsis.md"
$outputFile = "Executive-Synopsis.docx"

# Check if portable pandoc exists
if (!(Test-Path $pandocExe)) {
    Write-Host "Downloading portable Pandoc..." -ForegroundColor Cyan
    if (!(Test-Path $tempDir)) { New-Item -ItemType Directory -Path $tempDir | Out-Null }
    Invoke-WebRequest -Uri $pandocUrl -OutFile $pandocZip -UseBasicParsing
    Expand-Archive -Path $pandocZip -DestinationPath $tempDir -Force
    Write-Host "Download complete." -ForegroundColor Green
}

Write-Host "Converting $sourceFile to Word..." -ForegroundColor Cyan
& $pandocExe $sourceFile -o $outputFile --from markdown --metadata title="MedMeeasy Executive Synopsis"

if (Test-Path $outputFile) {
    Write-Host "`nSUCCESS! Created: $outputFile" -ForegroundColor Green
    Write-Host "`nNext: Export diagram from https://mermaid.live and insert into Word" -ForegroundColor Yellow
} else {
    Write-Host "Conversion failed!" -ForegroundColor Red
}
