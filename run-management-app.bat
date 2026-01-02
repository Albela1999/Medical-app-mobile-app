@echo off
echo Starting Management App...
cd "c:\Users\USER\Downloads\projects\front\medical-management-system\management-app"
set PATH=C:\Program Files\nodejs;%PATH%
set NODE_PATH=C:\Program Files\nodejs

if not exist ".\node_modules\react-scripts\scripts\start.js" (
    echo Installing dependencies...
    "%NODE_PATH%\npm.cmd" install
)

echo Starting server...
"%NODE_PATH%\node.exe" ".\node_modules\react-scripts\scripts\start.js"