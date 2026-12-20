@echo off
chcp 65001 >nul
title Iyilestiren Hikayeler
cd /d "%~dp0"
node araclar\sunucu.mjs
pause
