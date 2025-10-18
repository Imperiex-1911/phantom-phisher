# 🚀 PHASE 3 - CHROME EXTENSION INSTALLATION

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "👻 Phantom Phisher Guardian - Extension Setup" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Check if ML service is running
Write-Host "🔍 Checking ML Service..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8000/health" -UseBasicParsing -ErrorAction Stop
    $health = $response.Content | ConvertFrom-Json
    Write-Host "✅ ML Service is running: $($health.service)" -ForegroundColor Green
    Write-Host "   Status: $($health.status)" -ForegroundColor Green
}
catch {
    Write-Host "❌ ML Service is NOT running!" -ForegroundColor Red
    Write-Host "   Please start it first:" -ForegroundColor Red
    Write-Host "   cd ml-service" -ForegroundColor Yellow
    Write-Host "   python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000" -ForegroundColor Yellow
    Write-Host ""
    $continue = Read-Host "Continue anyway? (y/n)"
    if ($continue -ne "y") {
        exit
    }
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "📋 INSTALLATION STEPS" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "1️⃣  Open Chrome browser" -ForegroundColor Yellow
Write-Host ""

Write-Host "2️⃣  Navigate to: chrome://extensions/" -ForegroundColor Yellow
Write-Host ""

Write-Host "3️⃣  Enable 'Developer mode' (toggle in top-right)" -ForegroundColor Yellow
Write-Host ""

Write-Host "4️⃣  Click 'Load unpacked' button" -ForegroundColor Yellow
Write-Host ""

Write-Host "5️⃣  Select this folder:" -ForegroundColor Yellow
$extensionPath = Join-Path $PSScriptRoot "extension"
Write-Host "   $extensionPath" -ForegroundColor Cyan
Write-Host ""

Write-Host "6️⃣  Extension should appear with 👻 icon" -ForegroundColor Yellow
Write-Host ""

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "🧪 TESTING" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "1. Open Gmail: https://mail.google.com" -ForegroundColor Yellow
Write-Host ""

Write-Host "2. Send yourself a test phishing email:" -ForegroundColor Yellow
Write-Host "   Subject: URGENT: Verify your account NOW!" -ForegroundColor Cyan
Write-Host "   Body: Your account will be suspended in 24 hours." -ForegroundColor Cyan
Write-Host "         Click here to verify immediately!" -ForegroundColor Cyan
Write-Host ""

Write-Host "3. Refresh Gmail and look for warning banner 🚨" -ForegroundColor Yellow
Write-Host ""

Write-Host "4. Click extension icon 👻 to see statistics" -ForegroundColor Yellow
Write-Host ""

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "🐛 TROUBLESHOOTING" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "No warnings appearing?" -ForegroundColor Yellow
Write-Host "  • Check ML service: http://localhost:8000/health" -ForegroundColor White
Write-Host "  • Open browser console (F12) on Gmail" -ForegroundColor White
Write-Host "  • Look for: '👻 Phantom Phisher Guardian activated'" -ForegroundColor White
Write-Host ""

Write-Host "Extension not loading?" -ForegroundColor Yellow
Write-Host "  • Enable Developer Mode in chrome://extensions/" -ForegroundColor White
Write-Host "  • Check for errors in extension details" -ForegroundColor White
Write-Host "  • Click 'Reload' button under extension" -ForegroundColor White
Write-Host ""

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "📚 DOCUMENTATION" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Full guide:      extension\README.md" -ForegroundColor White
Write-Host "Quick start:     extension\QUICKSTART.md" -ForegroundColor White
Write-Host "Phase 3 summary: PHASE3-COMPLETE.md" -ForegroundColor White
Write-Host ""

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "✅ Ready to install! Follow the steps above" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Ask if user wants to open Chrome extensions page
$openChrome = Read-Host "Open Chrome extensions page now? (y/n)"
if ($openChrome -eq "y") {
    Start-Process "chrome://extensions/"
    Write-Host "✅ Opening Chrome extensions page..." -ForegroundColor Green
}

# Ask if user wants to open Gmail
$openGmail = Read-Host "Open Gmail for testing? (y/n)"
if ($openGmail -eq "y") {
    Start-Process "https://mail.google.com"
    Write-Host "✅ Opening Gmail..." -ForegroundColor Green
}

Write-Host ""
Write-Host "👻 Happy phishing hunting! 🎃" -ForegroundColor Magenta
Write-Host ""
