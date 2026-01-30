@echo off
echo Starting B.L.A.S.T. Selenium to Playwright Converter...

:: Start Backend
start cmd /k "python backend/main.py"

:: Start Frontend
cd frontend
start cmd /k "npm run dev"

echo App is starting. Backend on port 8000, Frontend on Vite default port (usually 5173).
pause
