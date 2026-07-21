$ErrorActionPreference = "Stop"
$repo = "https://github.com/NiellQiu/CDFFR-Quiz.git"
Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw "Git is not installed. Install Git for Windows, then run this script again."
}

if (-not (Test-Path ".git")) {
    git init
}
git branch -M main
git remote remove origin 2>$null
git remote add origin $repo
git add .

$staged = git diff --cached --name-only
if ($staged) {
    git commit -m "Deploy CDFFR Quiz website"
} else {
    Write-Host "No new file changes to commit."
}

git push -u origin main

Write-Host ""
Write-Host "Upload completed: https://github.com/NiellQiu/CDFFR-Quiz"
Write-Host "Enable Pages at Settings > Pages > Deploy from a branch > main > / (root)."
