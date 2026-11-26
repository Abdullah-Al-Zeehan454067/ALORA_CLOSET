@echo off
title ALORA CLOSET - Local Website Launcher
color 0E

:: Ensure Node.js and npm are on PATH
set PATH=%PATH%;C:\Program Files\nodejs;%APPDATA%\npm;%LOCALAPPDATA%\Programs\node

echo =====================================================================
echo           ALORA CLOSET - PREMIUM FASHION E-COMMERCE WEBSITE
echo =====================================================================
echo.

cd /d "%~dp0"
echo [OK] Project Directory: %CD%
echo.

echo [1/3] Checking Node.js...
node -v >nul 2>nul
if errorlevel 1 goto NO_NODE

echo [OK] Node.js is ready:
node -v
echo.

echo [2/3] Checking dependencies...
if not exist "node_modules" goto INSTALL_DEPS
echo [OK] Dependencies ready.
echo.
goto START_SERVER

:INSTALL_DEPS
echo Installing packages...
call npm install
if errorlevel 1 goto ERROR_EXIT
echo [OK] Dependencies installed.
echo.

:START_SERVER
echo [3/3] Starting Alora Closet Website on http://localhost:3000 ...
echo.
echo =====================================================================
echo  * Storefront URL : http://localhost:3000
echo  * Shop Catalog   : http://localhost:3000/shop
echo  * Admin Studio   : http://localhost:3000/admin
echo.
echo  ADMIN LOGIN (Default):
echo  - Admin ID / Email : admin@aloracloset.com (or username: admin)
echo  - Master Password  : alorapremium2026
echo =====================================================================
echo.

:: Open browser in background after 2 seconds
start "" cmd /c "ping 127.0.0.1 -n 3 >nul & start http://localhost:3000"

:: Start Next.js
call npm run dev
goto DONE

:NO_NODE
echo [ERROR] Node.js was not detected!
echo Please install Node.js from https://nodejs.org/
echo.
pause
exit /b 1

:ERROR_EXIT
echo.
echo [ERROR] Something went wrong during startup.
pause
exit /b 1

:DONE
echo.
echo Website server stopped.
pause
