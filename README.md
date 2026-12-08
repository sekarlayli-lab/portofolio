# Website Portofolio Pribadi (Bootstrap)

Dibuat dengan HTML, CSS, JavaScript, dan framework Bootstrap 5.3 (via CDN).

## Struktur
- index.html     : kerangka halaman (Beranda, Tentang, Kemampuan, Proyek, Kontak, Footer)
- css/style.css  : tema warna, tipografi, dan gaya tambahan di atas Bootstrap
- js/script.js   : data proyek dan kemampuan, filter, tema, efek mengetik, validasi form

## Cara menjalankan
Buka index.html di browser (butuh internet untuk memuat Bootstrap dan font).

## Cara mengubah
- Data diri: edit teks di index.html
- Foto profil: ganti baris document.getElementById('avatar').src di js/script.js menjadi 'foto.jpg'
- Proyek dan kemampuan: edit array `projects` dan `skills` di js/script.js

## Publikasi ke GitHub Pages
Unggah semua file ke repository, lalu Settings > Pages > pilih branch main.
