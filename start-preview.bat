@echo off
rem Preview LOKAL website nurse. Data dan PIN di sini hanya contoh, terpisah dari website online.
cd /d "%~dp0"
if not exist ".dev.vars" (
  echo # LOCAL PREVIEW ONLY - not production values> .dev.vars
  echo ADMIN_PIN=9999>> .dev.vars
  echo PIN_PEPPER=local-dev-pepper>> .dev.vars
)
if not exist ".wrangler\state\v3\d1" (
  call npx --yes wrangler@4 d1 execute nurse-siftreq-db --local --file schema/0000_init.sql --yes
  call npx --yes wrangler@4 d1 execute nurse-siftreq-db --local --file dev/seed-local.sql --yes
)
echo.
echo  Buka di browser:  http://localhost:8788        (halaman staff)
echo                    http://localhost:8788/admin.html  (admin, PIN 9999)
echo  Untuk berhenti: tekan Ctrl+C di jendela ini, atau tutup jendelanya.
echo.
start "" http://localhost:8788
call npx --yes wrangler@4 pages dev public --port 8788
