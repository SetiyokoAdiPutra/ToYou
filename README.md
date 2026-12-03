# Versi statis — HTML + CSS + JS murni

Isi folder ini adalah versi web ulang tahun tanpa React, tanpa Vite, dan tanpa build.
Tampilan, teks, foto, dan musik sama persis dengan versi sebelumnya.

## Cara upload ke GitHub Pages

1. Buat/commit repo berisi **isi folder ini** (bukan folder `static/`-nya, tapi file-file di dalamnya):

```bash
cd static
git init
git add .
git commit -m "Static birthday web for Belian"
git branch -M main
git remote add origin https://github.com/SetiyokoAdiPutra/SelamatBertambahUsia.git
git push -u origin main
```

2. Di GitHub, buka **Settings → Pages → Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main`
   - **Folder**: `/ (root)`

3. Jangan sertakan/workflow lama `.github/workflows/deploy.yml` di repo ini.
   Kalau masih ada, hapus atau matikan — workflow itu akan build versi React dan
   menimpa versi statis ini.

4. Web bisa diakses di:

```text
https://SetiyokoAdiPutra.github.io/SelamatBertambahUsia/
```

## Struktur

```text
index.html
styles.css
app.js
photos/
  hero-utama.webp
  photo-01.webp ... photo-10.webp
music/
  biru.mp3
```

Semua path relatif, jadi tetap jalan baik di `localhost`, `file://`, maupun di
subfolder GitHub Pages `/SelamatBertambahUsia/`.
