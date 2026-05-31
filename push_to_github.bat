@echo off
echo ===================================================
echo Pushing the AI Job Portal to your GitHub...
echo ===================================================

echo 1. Initializing Git Repository...
git init

echo 2. Adding all files...
git add .

echo 3. Committing files...
git commit -m "Initial commit: AI Job Portal Backend and Frontend"

echo 4. Setting main branch...
git branch -M main

echo 5. Linking to your GitHub repository...
git remote add origin https://github.com/nikita827009-source/AI-Powered-job-portal.git
REM In case the remote already exists from a previous attempt:
git remote set-url origin https://github.com/nikita827009-source/AI-Powered-job-portal.git

echo 6. Pushing to GitHub...
git push -u origin main --force

echo ===================================================
echo DONE! Your code should now be live on GitHub!
echo ===================================================
pause
