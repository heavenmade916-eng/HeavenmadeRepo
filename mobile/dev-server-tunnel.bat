@echo off
cd /d "%~dp0"
set PATH=C:\Program Files\nodejs;%PATH%
set CI=1
call npx expo start --tunnel
