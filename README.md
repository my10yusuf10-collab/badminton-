# Badminton Arena 3D — PWA Starter

Game badminton 3D berbasis web yang dapat dipasang di Android melalui browser (PWA) dan di-host melalui GitHub Pages.

## Fitur prototipe
- Lapangan badminton 3D, net, garis lapangan, pencahayaan, tribun sederhana.
- Karakter pemain 3D prosedural dan kok 3D.
- Kontrol sentuh: joystick, lob, smash, drop, hit, net.
- AI lawan dengan 3 tingkat kesulitan.
- Pemain dapat mengembalikan kok dari pukulan CPU dengan mendekati kok lalu memilih jenis pukulan.
- Skor badminton sampai 21 (selisih 2, maksimal 30).
- Pause, restart, hasil pertandingan.
- Manifest dan service worker untuk instalasi PWA.

## Upload ke GitHub Pages
1. Ekstrak ZIP.
2. Buat repository GitHub baru.
3. Upload semua isi folder ini (jangan upload folder ZIP-nya).
4. Buka **Settings → Pages**.
5. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu Save.
6. Tunggu deployment selesai. Buka URL GitHub Pages melalui Chrome Android.

## Instal di Android
1. Buka URL GitHub Pages di Chrome.
2. Tunggu sampai game selesai dimuat sekali dengan internet.
3. Tekan tombol **Install di HP** jika muncul, atau menu Chrome `⋮ → Install app / Add to Home screen`.
4. Jalankan dari ikon Badminton Arena.

## Catatan penting
- Game ini adalah prototipe 3D playable, bukan produksi setara game komersial AAA. Model karakter, stadion, dan animasi masih dibuat secara prosedural.
- Three.js diambil dari jsDelivr CDN, jadi koneksi internet dibutuhkan saat pemuatan pertama. Service worker menyimpan app shell, tetapi modul Three.js eksternal mungkin perlu diakses lagi saat cache browser dibersihkan.
- Untuk pengembangan lanjutan: model karakter rigged, animasi motion capture, audio, menu karakter, turnamen, dan multiplayer online.
- GitHub Pages wajib HTTPS agar PWA dapat diinstal.
