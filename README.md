# Personal Digital CV — Cocoa & Rose

Website portofolio single-page: **HTML5 + CSS3 + JavaScript Vanilla** (tanpa framework/backend). Siap dipublikasikan ke GitHub Pages atau Vercel.

## Struktur Project

```text
.
├── assets/                # foto, sertifikat, ikon, placeholder
├── css/style.css          # seluruh tampilan
├── js/cv-data.js          # ⭐ SEMUA ISI WEBSITE (edit di sini)
├── js/script.js           # logika render & interaktivitas
├── index.html             # kerangka halaman
├── README.md
└── vercel.json
```

## Font
- **Fraunces** — judul & aksen italic
- **Plus Jakarta Sans** — teks isi
- **DM Mono** — label kecil, angka, tanggal

## Bagian Website
Home · About · Education · Skills · Experience (Magang / Project Kuliah / Organisasi / Pelatih PMR) · Projects · Certificates · Contact

## Cara Mengedit (semua di `js/cv-data.js`)
- `profile` → nama, teks mengetik (`roles`), chip di sekitar foto, teks marquee
- `about` → kalimat pembuka, paragraf, `facts`, dan 4 kartu kanan (`pillars`)
- `skills` → `hardSkills` (dengan `level` 0–100) dan `softSkills`
- `experience` → tiap pengalaman punya array `images` (2–3 foto, bisa digeser)
- `contact` → email, Instagram, GitHub (LinkedIn sudah dihapus)
- Tulis `**kata**` untuk menyorot kata dengan warna.

### Menambah foto pengalaman
Simpan foto di `assets/`, lalu tambahkan baris di `images`:
```js
{ src: "assets/foto-saya.jpg", alt: "Deskripsi", caption: "Keterangan singkat" }
```
Foto placeholder (`experience-*.svg`) tinggal diganti dengan fotomu.

## Menjalankan Lokal
Buka `index.html` di browser, atau `python -m http.server 8000`.

## Publikasi
Push ke GitHub → import ke Vercel (Framework Preset: Other) → Deploy.

## Tombol CV
File CV ada di `assets/CV-Tanaya-Chandra-Kumala.pdf`. Tombol **Lihat CV** (Home, Contact, Footer) membuka PDF di tab baru
(`target="_blank"`, tanpa atribut `download`). `vercel.json` menambahkan header `Content-Disposition: inline`.
Untuk mengganti CV: timpa file PDF tersebut dengan nama yang sama.

## Projects
Bagian **Projects** diatur di `js/cv-data.js` → array `projects` (kind, judul, deskripsi, tags).
Tab "Project Kuliah" di Experience hanya ringkasan dan menautkan ke bagian ini.
Field `period` pada experience boleh dikosongkan; badge periode otomatis disembunyikan.

## Foto Profil
Foto di `assets/profil.jpeg` (rasio 2:3, 2000×3000 px), ditampilkan dalam frame arch. Ganti `avatarUrl` di `profile`
untuk memakai foto lain.

## Teknologi
HTML5 · CSS3 (custom properties, grid/flex, animasi) · JavaScript vanilla (render dari data, carousel, scroll-spy,
reveal on scroll). Tanpa framework, backend, maupun API berbayar. Font dari Google Fonts.

## Vibe Coding
Website ini dikembangkan dengan metode *vibe coding* (AI-assisted development) menggunakan **Google Antigravity**
sebagai AI coding agent, mencakup perancangan tema Cocoa & Rose, penulisan kode, perbaikan bug, pengujian tampilan
desktop/mobile, dan penyusunan dokumentasi.
