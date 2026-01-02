# Markdown to Word Export Guide

## Current Status
Pandoc is installed via winget but **requires a new PowerShell session** to load the updated PATH.

---

## ✅ Quick Solution (3 Steps)

### Step 1: Open a **NEW** PowerShell Terminal
Close the current terminal and open a fresh one (this loads the updated PATH with Pandoc).

### Step 2: Navigate to docs folder
```powershell
cd c:\Users\USER\Downloads\projects\front\medical-management-system\medical-app-repo\docs
```

### Step 3: Run Pandoc conversion
```powershell
pandoc Product-Requirements-Document.md -o Product-Requirements-Document.docx --from markdown --toc --number-sections
```

**Expected Result:** `Product-Requirements-Document.docx` created in the same folder.

---

## 🔧 Alternative: Use the Automation Script
```powershell
cd c:\Users\USER\Downloads\projects\front\medical-management-system\medical-app-repo\docs
powershell -ExecutionPolicy Bypass -File .\export-to-word.ps1
```

---

## 📊 Handling Mermaid Diagrams

### Option 1: Online Tool (Fastest)
1. Visit **https://mermaid.live**
2. Copy each `mermaid` code block from the PRD
3. Paste into the editor
4. Click **Actions** → **PNG** or **SVG**
5. Download and insert into Word document manually

### Option 2: Automated with mermaid-cli (Requires Node.js)
```powershell
# Install mermaid-cli globally
npm install -g @mermaid-js/mermaid-cli

# Run the export script with diagram rendering
powershell -ExecutionPolicy Bypass -File .\export-to-word.ps1 -RenderMermaid

# PNGs will be in docs/diagrams/ folder
```

Then insert the PNG files into the Word document at the appropriate sections.

---

## 🎨 Custom Styling (Optional)

### Create a Reference Document
1. Open a blank Word document
2. Customize styles:
   - **Heading 1** → Your company brand color
   - **Heading 2** → Secondary color
   - **Normal** → Preferred font (e.g., Calibri 11pt)
   - **Table** → Apply grid style
3. Save as `_reference.docx` in the `docs` folder

### Use Reference in Conversion
```powershell
pandoc Product-Requirements-Document.md -o Product-Requirements-Document.docx --from markdown --toc --number-sections --reference-doc=_reference.docx
```

---

## 🚨 Troubleshooting

### Problem: "pandoc is not recognized"
**Solution:** 
- Close **all** PowerShell windows
- Open a **new** PowerShell window (PATH refresh)
- Verify: `pandoc --version`

### Problem: "Package already installed" but command not found
**Solution:**
```powershell
# Find Pandoc installation path
Get-ChildItem "C:\Users\$env:USERNAME\AppData\Local\Programs" -Recurse -Filter "pandoc.exe" | Select-Object FullName

# Add to PATH manually if needed (replace with actual path)
$env:PATH += ";C:\Users\$env:USERNAME\AppData\Local\Programs\Pandoc"
pandoc --version
```

### Problem: Diagrams not appearing in Word
**Cause:** Mermaid code blocks are text-based and won't render in Word.

**Solution:** Export diagrams as images first:
- Use https://mermaid.live
- Or install mermaid-cli: `npm install -g @mermaid-js/mermaid-cli`
- Run: `mmdc -i diagram.mmd -o diagram.png`

### Problem: Permission denied during script execution
**Solution:**
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Bypass -Force
```

### Problem: Tables not formatting correctly
**Solution:** Use `--reference-doc` with pre-styled tables, or manually format in Word after export.

---

## 🎯 VS Code Extension Alternative (No Pandoc Required)

### Install Extension
1. Open VS Code Extensions (Ctrl+Shift+X)
2. Search: **"Markdown PDF"** or **"Docs to Markdown"**
3. Install the extension

### Export
1. Open `Product-Requirements-Document.md` in VS Code
2. Right-click in the editor → **"Markdown PDF: Export (docx)"**
3. Choose destination folder

**Note:** Some extensions may have limited diagram support.

---

## 📦 What Gets Exported

✅ **Included:**
- All headings with automatic numbering
- Table of contents (TOC)
- Tables with borders
- Code blocks (formatted as monospace)
- Bullet lists and numbered lists
- Bold, italic, inline code

⚠️ **Needs Manual Work:**
- Mermaid diagrams (must be converted to images)
- Custom styling (unless using reference doc)
- Page breaks (add in Word if needed)

---

## 🔄 Recommended Workflow

1. **First export:** Generate basic DOCX with Pandoc
2. **Extract diagrams:** Use mermaid.live to export all 4 diagrams as PNG
3. **Insert diagrams:** Open DOCX, insert images at diagram placeholder sections
4. **Apply styling:** Use Word styles or reference doc for branding
5. **Add page breaks:** Before major sections (Architecture, Data Model, Testing, Roadmap)
6. **Final review:** Check TOC, headers, footers, page numbers

---

## 📝 Example Commands Summary

```powershell
# Basic conversion
pandoc Product-Requirements-Document.md -o Product-Requirements-Document.docx --from markdown --toc --number-sections

# With custom styling
pandoc Product-Requirements-Document.md -o Product-Requirements-Document.docx --from markdown --toc --number-sections --reference-doc=_reference.docx

# Add metadata
pandoc Product-Requirements-Document.md -o Product-Requirements-Document.docx --from markdown --toc --number-sections --metadata title="MedMeeasy PRD" --metadata author="Product Team"

# Using automation script (simplest)
powershell -ExecutionPolicy Bypass -File .\export-to-word.ps1
```

---

## ✨ Next Steps

1. **Open a NEW PowerShell terminal** (critical for PATH refresh)
2. Run the basic pandoc command above
3. Verify `Product-Requirements-Document.docx` is created
4. Export Mermaid diagrams separately and insert manually
5. Apply final styling in Word

---

**Need Help?** Check the troubleshooting section above or run the automation script which handles most edge cases automatically.
