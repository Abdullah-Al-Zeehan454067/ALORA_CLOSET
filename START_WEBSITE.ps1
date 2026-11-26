# ALORA CLOSET — PowerShell Website Launcher
$Host.UI.RawUI.WindowTitle = "ALORA CLOSET - Local Website Launcher"
Write-Host "=====================================================================" -ForegroundColor Yellow
Write-Host "          ALORA CLOSET - PREMIUM FASHION E-COMMERCE WEBSITE" -ForegroundColor Yellow
Write-Host "=====================================================================" -ForegroundColor Yellow
Write-Host ""

$env:Path += ";C:\Program Files\nodejs;$env:APPDATA\npm"

Set-Location -Path $PSScriptRoot
Write-Host "[OK] Working Directory: $PSScriptRoot" -ForegroundColor Green

# 1. Check Node
Write-Host "[1/3] Checking Node.js..." -ForegroundColor Cyan
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Node.js is not found on your system." -ForegroundColor Red
    Write-Host "Please install Node.js (LTS version) from https://nodejs.org/"
    Read-Host "Press Enter to exit..."
    exit 1
}
$nodeVer = node -v
Write-Host "[OK] Detected Node.js: $nodeVer" -ForegroundColor Green
Write-Host ""

# 2. Check dependencies
Write-Host "[2/3] Checking dependencies..." -ForegroundColor Cyan
if (!(Test-Path "node_modules")) {
    Write-Host "Installing project packages (npm install)..." -ForegroundColor Yellow
    npm install
} else {
    Write-Host "[OK] Project dependencies ready." -ForegroundColor Green
}
Write-Host ""

# 3. Launch
Write-Host "[3/3] Launching Alora Closet Server..." -ForegroundColor Cyan
Write-Host "=====================================================================" -ForegroundColor Yellow
Write-Host "  * Storefront URL : http://localhost:3000" -ForegroundColor White
Write-Host "  * Shop Page      : http://localhost:3000/shop" -ForegroundColor White
Write-Host "  * Admin Studio   : http://localhost:3000/admin" -ForegroundColor White
Write-Host ""
Write-Host "  ADMIN CREDENTIALS:" -ForegroundColor White
Write-Host "  - Email/ID : admin@aloracloset.com (or username: admin)" -ForegroundColor White
Write-Host "  - Password : alorapremium2026" -ForegroundColor White
Write-Host "=====================================================================" -ForegroundColor Yellow
Write-Host ""

Start-Process "http://localhost:3000"
npx next dev -p 3000

Read-Host "Press Enter to close window..."
