#!/usr/bin/env bash
set -euo pipefail

REPO="https://github.com/NiellQiu/CDFFR-Quiz.git"
cd "$(dirname "$0")"

command -v git >/dev/null 2>&1 || {
  echo "Git is not installed."
  exit 1
}

if [ ! -d .git ]; then
  git init
fi

git branch -M main
git remote remove origin 2>/dev/null || true
git remote add origin "$REPO"
git add .

if ! git diff --cached --quiet; then
  git commit -m "Deploy CDFFR Quiz website"
fi

git push -u origin main

echo "Upload completed: https://github.com/NiellQiu/CDFFR-Quiz"
echo "Enable Pages: Settings > Pages > Deploy from a branch > main > / (root)"
