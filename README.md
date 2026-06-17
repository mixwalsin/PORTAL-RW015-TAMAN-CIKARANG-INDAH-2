# PORTAL DIGITAL ADMINISTRASI RW 015

Portal digital statis untuk **RW 015 Perumahan Taman Cikarang Indah 2** yang mencakup:

- Administrasi RW
- Adminduk RW
- Data RT 001 sampai RT 007
- Surat menyurat
- Agenda dan rapat
- Organizer kegiatan
- Dokumentasi
- Pengurus RW 015
- Pengaturan aplikasi
- Landing page informasi publik RW

> Semua data pada project ini adalah **data dummy lokal** dan **bukan data warga asli**.

## Teknologi

- HTML
- CSS
- JavaScript
- Data dummy lokal
- `LocalStorage` untuk simulasi penyimpanan sementara

## Struktur Folder

```text
assets/
├── icons/
├── images/
└── logo/
admin/
css/
data/
docs/
js/
pages/
index.html
login.html
```

## File Utama

- `index.html`
- `login.html`
- `admin/dashboard.html`
- `admin/adminduk.html`
- `admin/surat.html`
- `admin/agenda.html`
- `admin/kegiatan.html`
- `admin/dokumentasi.html`
- `admin/pengurus.html`
- `admin/pengaturan.html`
- `css/style.css`
- `js/app.js`
- `js/dashboard.js`
- `js/adminduk.js`
- `js/surat.js`
- `data/dummy-data.js`

## Cara Menjalankan

Karena project ini berupa aplikasi statis, Anda bisa menjalankannya dengan dua cara:

### Opsi 1 — Buka langsung di browser

1. Clone atau download repository ini.
2. Buka file `index.html` di browser.

### Opsi 2 — Jalankan server lokal sederhana

Jika ingin navigasi file lebih nyaman, jalankan server statis:

```bash
cd /home/runner/work/PORTAL-RW015-TAMAN-CIKARANG-INDAH-2/PORTAL-RW015-TAMAN-CIKARANG-INDAH-2
python3 -m http.server 8000
```

Lalu buka:

```text
http://localhost:8000
```

## Akses Login Dummy

- **Username:** `admin`
- **Password:** `rw015`

Password dapat diubah dari menu **Pengaturan** dan akan disimpan ke `LocalStorage`.

## Fitur Utama

- Landing page informasi publik RW
- Dashboard admin dengan statistik RT 001–RT 007
- Modul Adminduk dengan filter RT dan tabel data dummy
- Modul surat menyurat dengan status surat dan detail dummy
- Pengaturan upload logo RW dan RT 001–RT 007
- Penyimpanan logo, judul aplikasi, informasi publik, dan password dummy ke `LocalStorage`
- Desain responsif untuk mobile dan desktop

## Publikasi ke GitHub Pages

Project ini siap dipublish sebagai situs statis:

1. Push repository ke GitHub.
2. Aktifkan **GitHub Pages** pada branch utama.
3. Pilih root repository sebagai source.

## Catatan

- Tidak ada integrasi database.
- Tidak ada data pribadi asli.
- Semua fitur simpan/edit pada tahap ini bersifat simulasi berbasis browser.
