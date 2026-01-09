@echo off
echo ========================================
echo   AI Features Setup - Dhan Rakshak
echo ========================================
echo.

REM Check if .env file exists
if exist .env (
    echo [✓] .env file found
    echo.
    echo Current .env contents:
    type .env
    echo.
    echo ========================================
    goto :check_key
) else (
    echo [!] .env file not found
    echo.
    echo Creating .env file from template...
    copy .env.example .env >nul 2>&1
    echo.
    echo [✓] .env file created!
    echo.
    echo ========================================
    echo   IMPORTANT: Configure your API key
    echo ========================================
    echo.
    echo 1. Get your API key from: https://platform.openai.com/api-keys
    echo 2. Open .env file in notepad
    echo 3. Replace 'your_openai_api_key_here' with your actual key
    echo 4. Save and close the file
    echo 5. Run this script again
    echo.
    pause
    notepad .env
    goto :check_key
)

:check_key
echo.
echo Checking API key configuration...
echo.

findstr /C:"sk-" .env >nul 2>&1
if %errorlevel% equ 0 (
    echo [✓] API key appears to be configured
    echo.
    echo ========================================
    echo   Next Steps:
    echo ========================================
    echo.
    echo 1. Start the development server:
    echo    npm run dev
    echo.
    echo 2. Open the test page:
    echo    http://localhost:5173/test-ai.html
    echo.
    echo 3. Click "Run All Tests" to verify AI is working
    echo.
    echo 4. Navigate to "Financial Overview" in the app
    echo.
) else (
    echo [!] API key not configured yet
    echo.
    echo Please edit .env and add your OpenAI API key
    echo Format: VITE_OPENAI_API_KEY=sk-your-actual-key-here
    echo.
    notepad .env
)

echo.
echo ========================================
echo   Troubleshooting
echo ========================================
echo.
echo If AI still doesn't work:
echo.
echo 1. Verify API key is correct (starts with sk-)
echo 2. Check you have credits at: https://platform.openai.com/account/usage
echo 3. Restart the dev server after changing .env
echo 4. Check browser console (F12) for errors
echo 5. Run the test page: http://localhost:5173/test-ai.html
echo.
pause
