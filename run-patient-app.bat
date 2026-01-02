@echo off
echo Starting Patient App...
cd "c:\Users\USER\Downloads\projects\front\medical-management-system\medical-app-repo\patient-app"
set PATH=C:\Program Files\nodejs;%PATH%
set NODE_PATH=C:\Program Files\nodejs
set PORT=3001

if not exist ".\node_modules\react-scripts\scripts\start.js" (
    echo Installing dependencies...
    "%NODE_PATH%\npm.cmd" install
)

echo Starting server on port 3001...
"%NODE_PATH%\node.exe" ".\node_modules\react-scripts\scripts\start.js"