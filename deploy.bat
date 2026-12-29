@echo off
title Falah Cyber Academy: put online
cd /d "%~dp0"
echo Your browser may open once. Sign in to Cloudflare and press Allow.
echo.
call npx --yes wrangler@4.177.0 deploy
echo.
echo If you see an address that ends with workers.dev above, the website is live.
pause
