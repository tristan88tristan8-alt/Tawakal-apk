# Panduan Membuat File `.apk` (Belajar Tawakal)

Proyek **Belajar Tawakal** sudah disiapkan sebagai proyek Android full offline (`android/` + Capacitor) dan sudah dilengkapi workflow **GitHub Actions** di `.github/workflows/build-apk.yml`.

## Cara 1: Auto-Build APK Gratis via GitHub (Tanpa Android Studio)

1. Buat repositori baru di **GitHub**, lalu upload/push seluruh proyek ini (termasuk folder `.github/` dan `android/`).
2. Buka tab **Actions** di repositori GitHub Anda.
3. Pilih workflow **Build APK Belajar Tawakal** (otomatis berjalan saat push ke `main`/`master`, atau klik **Run workflow**).
4. Setelah selesai (tanda centang hijau), buka hasil run tersebut lalu unduh **Artifacts → Belajar-Tawakal-APK** untuk mendapatkan file **`Belajar-Tawakal.apk`**.
5. Kirim file `.apk` tersebut ke HP Android dan instal — aplikasi berjalan **100% offline** tanpa koneksi website.

## Cara 2: Build Manual via Android Studio (Jika di Komputer)

1. Jalankan `npm install && npm run android:sync`.
2. Buka folder `android/` di Android Studio.
3. Klik **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.
