# Preview lokal website nurse

Folder ini adalah salinan kode dari GitHub `haqigokil/Nurse-Siftreq` (branch `main`, diambil 9 Des 2026).
Preview di sini memakai database LOKAL berisi data contoh. Website online dan datanya tidak tersentuh.

## Menyalakan
Klik dua kali `start-preview.bat`. Browser terbuka ke http://localhost:8788 (refresh kalau masih kosong).

- Staff contoh: `サンプル 花子`, `サンプル 太郎`, `テスト 美咲`, `テスト 健一`, PIN `1111`
- `デモ 由美` belum punya PIN, untuk mencoba alur login pertama
- Admin: pilih 管理者（Admin）, PIN `9999` (atau buka /admin.html)

PIN di atas hanya untuk lokal (file `.dev.vars`), bukan PIN website online.

## Mengedit tampilan
Ubah file di `public/` (misalnya `styles.css`, `index.html`, `app.js`), simpan, lalu refresh browser.
File di `functions/` (API) juga otomatis dimuat ulang.

## Mematikan
Tekan `Ctrl+C` di jendela hitam server, atau tutup jendelanya.

## Data contoh rusak / mau mulai dari awal
Klik dua kali `dev\reset-local-db.bat`.

## Mengirim perubahan ke GitHub
PERHATIAN: setiap perubahan yang masuk ke branch `main` langsung dideploy ke https://nurse-siftreq.pages.dev.
Jangan unggah `.dev.vars` atau folder `.wrangler`.
- Paling aman: minta Claude membuat pull request dari perubahan di folder ini, lalu cek dulu sebelum di-merge.
- Tanpa Git: di github.com buka repo, Add file > Upload files, pilih "Create a new branch" lalu buat pull request.
- Dengan Git (install dari https://git-scm.com/download/win), folder ini bisa dijadikan clone biasa.
