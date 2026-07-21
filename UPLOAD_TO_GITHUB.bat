@echo off
setlocal
title Upload CDFFR Quiz to GitHub

echo ==========================================
echo  CDFFR Quiz - GitHub Upload
echo ==========================================
echo.

where git >nul 2>nul
if errorlevel 1 (
  echo ERROR: Git is not installed.
  echo Install Git for Windows from https://git-scm.com/download/win
  echo Then run this file again.
  pause
  exit /b 1
)

cd /d "%~dp0"

if not exist ".git" (
  git init
  if errorlevel 1 goto :error
)

git branch -M main
git remote remove origin >nul 2>nul
git remote add origin https://github.com/NiellQiu/CDFFR-Quiz.git
if errorlevel 1 goto :error

git add .
if errorlevel 1 goto :error

git diff --cached --quiet
if not errorlevel 1 (
  echo No new file changes to commit.
) else (
  git commit -m "Deploy CDFFR Quiz website"
  if errorlevel 1 (
    echo.
    echo Git may need your name and email. Run these commands, then retry:
    echo   git config --global user.name "Your Name"
    echo   git config --global user.email "your-email@example.com"
    pause
    exit /b 1
  )
)

echo.
echo Uploading to GitHub...
echo A GitHub sign-in window may appear.
git push -u origin main
if errorlevel 1 (
  echo.
  echo Standard upload was not accepted.
  echo This usually means the GitHub repository already contains files.
  echo Follow the manual method in UPLOAD_INSTRUCTIONS.txt.
  pause
  exit /b 1
)

echo.
echo ==========================================
echo Upload completed.
echo Repository:
echo https://github.com/NiellQiu/CDFFR-Quiz
echo.
echo Next: enable GitHub Pages:
echo Settings ^> Pages ^> Deploy from a branch
echo Branch: main   Folder: / (root)
echo ==========================================
pause
exit /b 0

:error
echo.
echo Upload preparation failed. Read the message above.
pause
exit /b 1
