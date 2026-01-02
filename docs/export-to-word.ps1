<#
Script: export-to-word.ps1
Purpose: Convert Product-Requirements-Document.md to Product-Requirements-Document.docx
Prereqs: Pandoc (winget/choco), optional mermaid-cli for diagram rendering.
Usage: Run from repo root or docs folder.
Example: powershell -ExecutionPolicy Bypass -File .\docs\export-to-word.ps1
#>

param(
    [string]$Source = "Product-Requirements-Document.md",
    [string]$Output = "Product-Requirements-Document.docx",
    [switch]$RenderMermaid,
    [string]$DiagramDir = "diagrams"
)

function Ensure-Pandoc {
    if (Get-Command pandoc -ErrorAction SilentlyContinue) { return }
    Write-Host "Pandoc not found. Attempting install via winget..." -ForegroundColor Yellow
    if (Get-Command winget -ErrorAction SilentlyContinue) {
        winget install --id=JohnMacFarlane.Pandoc -e --source winget
    } elseif (Get-Command choco -ErrorAction SilentlyContinue) {
        choco install pandoc -y
    } else {
        throw "Neither winget nor choco available. Install Pandoc manually: https://pandoc.org/install.html"
    }
}

function Extract-MermaidBlocks {
    param([string]$FilePath, [string]$OutDir)
    if (!(Test-Path $FilePath)) { throw "File not found: $FilePath" }
    if (!(Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir | Out-Null }
    $content = Get-Content $FilePath -Raw
    $regex = [regex]'```mermaid\s*(.*?)```'
    $matches = $regex.Matches($content)
    $i = 1
    foreach ($m in $matches) {
        $diagram = $m.Groups[1].Value.Trim()
        $diagramFile = Join-Path $OutDir ("diagram_$i.mmd")
        $diagram | Out-File -FilePath $diagramFile -Encoding UTF8
        Write-Host "Extracted mermaid diagram -> $diagramFile" -ForegroundColor Cyan
        $i++
    }
    return $matches.Count
}

function Render-MermaidPNGs {
    param([string]$Dir)
    if (!(Get-Command mmdc -ErrorAction SilentlyContinue)) {
        Write-Host "mermaid-cli not found. Installing locally (requires Node.js) ..." -ForegroundColor Yellow
        if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
            throw "Node.js/npm not found. Install from https://nodejs.org first to auto-render diagrams."
        }
        npm install -g @mermaid-js/mermaid-cli
    }
    Get-ChildItem -Path $Dir -Filter *.mmd | ForEach-Object {
        $png = $_.FullName -replace ".mmd$", ".png"
        Write-Host "Rendering $_ -> $png" -ForegroundColor Green
        mmdc -i $_.FullName -o $png --backgroundColor transparent
    }
}

function Convert-MarkdownToWord {
    param([string]$Src, [string]$Dst)
    if (!(Test-Path $Src)) { throw "Source markdown not found: $Src" }
    pandoc $Src -o $Dst --from markdown --toc --number-sections --metadata title="MedMeeasy PRD" --reference-doc=./_reference.docx 2>$null
    if (!(Test-Path $Dst)) { throw "Pandoc conversion failed; check output for errors." }
    Write-Host "DOCX generated: $Dst" -ForegroundColor Green
}

Write-Host "Starting export process..." -ForegroundColor Magenta
Ensure-Pandoc

Push-Location (Split-Path -Parent $PSCommandPath)
try {
    if ($RenderMermaid) {
        $count = Extract-MermaidBlocks -FilePath $Source -OutDir $DiagramDir
        if ($count -gt 0) { Render-MermaidPNGs -Dir $DiagramDir }
        else { Write-Host "No mermaid diagrams found." -ForegroundColor Yellow }
    }
    Convert-MarkdownToWord -Src $Source -Dst $Output
    Write-Host "Export complete." -ForegroundColor Magenta
} finally {
    Pop-Location
}

Write-Host "Next: Insert PNG diagrams manually into Word if needed." -ForegroundColor Cyan
