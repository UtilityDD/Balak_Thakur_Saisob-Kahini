@echo off
cd /d "%~dp0"
if not exist node_modules\@remotion\cli\remotion-cli.js (
    echo Install the pinned dependencies with npm ci from this folder.
    pause
    exit /b 1
)
node node_modules\@remotion\cli\remotion-cli.js studio src\variant.tsx --port=3116
