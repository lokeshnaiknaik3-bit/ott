@echo off
echo ========================================
echo    StreamNest API Server Setup
echo ========================================
echo.

echo [1/4] Checking if MySQL is running...
mysql -u root -psanju -e "SELECT 1;" >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ MySQL is not running. Please start MySQL first.
    pause
    exit /b 1
)
echo ✅ MySQL is running

echo.
echo [2/4] Setting up database...
mysql -u root -psanju < create_db.sql
if %errorlevel% neq 0 (
    echo ❌ Database setup failed
    pause
    exit /b 1
)
echo ✅ Database setup complete

echo.
echo [3/4] Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ Dependencies installation failed
    pause
    exit /b 1
)
echo ✅ Dependencies installed

echo.
echo [4/4] Starting server...
echo.
echo 🚀 Server starting on http://localhost:5000
echo 📱 API Base URL: http://localhost:5000/api
echo 🔍 Health Check: http://localhost:5000/api/health
echo.
echo 📚 Now you can:
echo    1. Open Postman
echo    2. Follow POSTMAN_SETUP.md guide
echo    3. Test your API endpoints
echo.
echo Press Ctrl+C to stop the server
echo.

npm start 