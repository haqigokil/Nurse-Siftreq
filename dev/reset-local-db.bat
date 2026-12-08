@echo off
rem Mengisi ulang database LOKAL dengan data contoh. Tidak menyentuh database online.
cd /d "%~dp0.."
call npx --yes wrangler@4 d1 execute nurse-siftreq-db --local --file schema/0000_init.sql --yes
call npx --yes wrangler@4 d1 execute nurse-siftreq-db --local --file schema/0001_add_code_k.sql --yes
call npx --yes wrangler@4 d1 execute nurse-siftreq-db --local --file dev/seed-local.sql --yes
echo.
echo Database lokal sudah di-reset dengan data contoh.
pause
