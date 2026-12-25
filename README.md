# Body to Body massage

Website layanan **Body to Body massage 24 Jam** dengan tampilan modern menyerupai aplikasi Android untuk wilayah **Jakarta Pusat, Jakarta Selatan, Jakarta Timur, Jakarta Utara, dan Jakarta Barat**. Seluruh informasi pemesanan dan booking terapis terhubung langsung ke WhatsApp resmi **081401610376** tanpa menampilkan harga di halaman website.

## Fitur Utama

- **Tampilan seperti aplikasi Android**: Bar atas bersih (nama brand & tombol WhatsApp resmi) tanpa menu di atas, dengan seluruh tombol navigasi tersusun rapi di bagian bawah (`Bottom Navigation`) pada layar ponsel maupun desktop.
- **Layanan 24 jam tanpa daftar harga**:
  - `Body massage`
  - `Body massage Scrub`
  - `massage vitality`
  - `Massage body to body`
- **Detail layanan interaktif**: Panel modal/bottom-sheet untuk membaca manfaat, kenyamanan, dan langsung booking via WhatsApp.
- **Artikel & cakupan 5 wilayah Jakarta**: Artikel lengkap dengan filter wilayah dan kotak pencarian untuk:
  - Jakarta Pusat
  - Jakarta Selatan
  - Jakarta Timur
  - Jakarta Utara
  - Jakarta Barat
- **Formulir booking WhatsApp tervalidasi**: Memilih layanan, wilayah, perkiraan waktu, dan catatan area lalu membuat tautan pesan siap kirim ke `https://wa.me/6281401610376`.

## Teknologi

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Lucide React Icons
- Node built-in test runner (`node:test`) melalui `tsx`

## Struktur Proyek

```text
.
├── .github/workflows/ci-deploy.yml   # GitHub Actions (lint, test, build & deploy GitHub Pages)
├── public/
│   ├── .nojekyll                     # Nonaktifkan Jekyll di GitHub Pages
│   ├── 404.html                      # Halaman pengalihan aman untuk GitHub Pages
│   ├── favicon.svg                   # Ikon brand website
│   ├── manifest.webmanifest          # Metadata tampilan aplikasi standalone
│   ├── robots.txt                    # Panduan crawler mesin pencari
│   └── sitemap.xml                   # Peta situs domain utama
├── CNAME                             # Domain kustom GitHub Pages (www.b2bmassage.my.id)
├── index.html                        # Entry HTML & metadata SEO bahasa Indonesia
├── src/
│   ├── assets/images/                # Aset foto layanan spa
│   ├── components/
│   │   ├── ArticleReaderSheet.tsx    # Pembaca artikel wilayah Jakarta
│   │   ├── BookingSection.tsx        # Formulir pembuat pesan WhatsApp
│   │   ├── BottomNav.tsx             # Navigasi bawah aplikasi (mobile & desktop)
│   │   ├── Footer.tsx                # Footer website
│   │   ├── Header.tsx                # Header atas bersih dengan tombol WhatsApp resmi
│   │   ├── RegionsArticlesSection.tsx# Daftar, filter, dan pencarian artikel Jakarta
│   │   ├── SafeImage.tsx             # Komponen gambar dengan fallback aman
│   │   ├── ServiceCard.tsx           # Kartu layanan massage
│   │   ├── ServiceDetailSheet.tsx    # Modal detail layanan
│   │   └── WhatsAppIcon.tsx          # Ikon resmi WhatsApp (SVG)
│   ├── data/catalog.ts               # Data layanan & 5 artikel wilayah Jakarta
│   ├── utils/
│   │   ├── whatsapp.ts               # Generator pesan/URL WhatsApp & validasi form
│   │   └── whatsapp.test.ts          # Unit test logika & pengecekan bebas harga
│   ├── App.tsx                       # Komponen utama aplikasi
│   ├── index.css                     # Konfigurasi Tailwind v4 & token tema
│   └── main.tsx                      # Entry point React
├── package.json
└── vite.config.ts
```

## Menjalankan Secara Lokal

1. Pastikan Node.js versi **20 atau lebih baru** (disarankan Node.js 22) sudah terpasang.
2. Instal dependensi:

```bash
npm install
```

3. Jalankan server pengembangan:

```bash
npm run dev
```

4. Buka `http://localhost:3000` di browser.

## Perintah Penting

```bash
# Pengecekan tipe TypeScript
npm run lint

# Menjalankan unit test (WhatsApp URL, filter artikel, validasi, bebas harga)
npx --no-install tsx --test src/utils/whatsapp.test.ts

# Build produksi ke folder dist/
npm run build

# Pratinjau hasil build produksi
npm run preview
```

## Deploy Otomatis ke GitHub Pages

Repository ini dilengkapi workflow [`.github/workflows/ci-deploy.yml`](.github/workflows/ci-deploy.yml) yang otomatis berjalan setiap ada `push` atau `pull_request` ke branch `main`:

1. Menginstal dependensi (`npm ci` bila `package-lock.json` tersedia, atau `npm install --no-audit --no-fund`).
2. Menjalankan pengecekan tipe TypeScript (`npm run lint`).
3. Menjalankan seluruh unit test (`npx --no-install tsx --test src/utils/whatsapp.test.ts`).
4. Membangun aplikasi produksi ke folder `dist/` dengan jalur relatif (`base: './'`) serta menyalin otomatis `CNAME`, `.nojekyll`, dan aset gambar ke `dist/`.
5. Memverifikasi kelengkapan berkas produksi (`index.html`, `.nojekyll`, `CNAME`, `favicon.svg`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `404.html`).
6. Men-deploy folder `dist/` langsung ke **GitHub Pages** menggunakan `actions/deploy-pages@v4`.

> **Catatan penting di pengaturan GitHub**: Buka **Settings → Pages → Build and deployment → Source**, lalu pilih **GitHub Actions** agar website menampilkan hasil build Vite yang lengkap (bukan file mentah branch `main`), dan pastikan DNS `www.b2bmassage.my.id` mengarah ke GitHub Pages.

## Kontak Resmi

- **Website**: [https://www.b2bmassage.my.id](https://www.b2bmassage.my.id)
- **WhatsApp 24 Jam**: [081401610376](https://wa.me/6281401610376)
- **Wilayah Layanan**: Jakarta Pusat, Jakarta Selatan, Jakarta Timur, Jakarta Utara, Jakarta Barat
