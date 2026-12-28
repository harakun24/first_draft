# Integrasi Buku Digital

Semua halaman di dalam `pages/` sekarang memuat tombol **✕ Tutup**. Tombol memakai urutan berikut:

1. Mencoba menutup tab melalui `window.close()`.
2. Jika tab tidak dapat ditutup, membuka URL buku yang diberikan secara eksplisit.
3. Jika URL eksplisit tidak diberikan, kembali melalui `history.back()`.
4. Jika histori tidak tersedia, menggunakan `document.referrer` sebagai fallback.

## Menentukan URL buku tujuan

Untuk memastikan tombol kembali ke halaman buku yang tepat, teruskan URL buku melalui parameter `bookReturn` pada tautan menuju halaman interaktif. Nilainya harus di-URL-encode.

Contoh membuat tautan dari halaman buku menggunakan JavaScript:

```js
const interactivePage = new URL(
  "https://domain-aplikasi.example/pages/bab-1-media-1/"
);

interactivePage.searchParams.set("bookReturn", window.location.href);
window.location.href = interactivePage.href;
```

Jika URL buku selalu sama untuk suatu halaman, alternatifnya adalah mengatur atribut berikut pada elemen `<body>` di halaman tersebut:

```html
<body data-book-return-url="https://domain-buku.example/alamat-buku/">
```

Ganti URL contoh dengan alamat buku digital klien yang sebenarnya. URL IPAS pada referensi digunakan sebagai contoh struktur buku, bukan ditetapkan sebagai tujuan default proyek ini.

## Berkas bersama

- `public/scripts/book-close.js`: logika tombol dan fallback navigasi.
- `public/styles/book-close.css`: tampilan tombol, termasuk penyesuaian layar mobile.

Untuk halaman baru di dalam `pages/`, sertakan stylesheet di `<head>` dan script sebelum `</body>`:

```html
<link rel="stylesheet" href="../../public/styles/book-close.css" />
<script src="../../public/scripts/book-close.js"></script>
```
