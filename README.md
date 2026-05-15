# 🐟 UD. Baura — Website Resmi

Website profesional untuk UD. Baura, pengepul dan distributor hasil laut premium
dari Labuhan Lombok, Lombok Timur, NTB.

Dibangun dengan **Next.js 14**, **MySQL**, dan **Tailwind CSS**.

---

## 📁 Struktur Proyek

```
baura-website/
├── database/
│   └── schema.sql              # Schema MySQL + seed data
├── scripts/
│   └── migrate.js              # Script migrasi database
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout (font, metadata)
│   │   ├── page.tsx            # Halaman Beranda
│   │   ├── about/
│   │   │   └── page.tsx        # Halaman Tentang Kami
│   │   ├── products/
│   │   │   └── page.tsx        # Halaman Katalog Produk
│   │   ├── partnership/
│   │   │   └── page.tsx        # Halaman Program Kemitraan
│   │   ├── contact/
│   │   │   └── page.tsx        # Halaman Kontak & Inquiry
│   │   └── api/
│   │       ├── products/route.ts   # GET /api/products
│   │       ├── inquiry/route.ts    # POST /api/inquiry
│   │       └── contact/route.ts    # POST /api/contact
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      # Navigasi + language toggle
│   │   │   └── Footer.tsx      # Footer dengan sitemap
│   │   └── sections/
│   │       ├── HeroSection.tsx       # Hero dengan slider
│   │       ├── StatsSection.tsx      # Statistik perusahaan
│   │       ├── ProductsPreview.tsx   # 4 produk unggulan
│   │       ├── WhyUsSection.tsx      # Keunggulan + Distribution + Testimonials + CTA
│   │       ├── DistributionSection.tsx
│   │       ├── TestimonialsSection.tsx
│   │       └── CtaSection.tsx
│   ├── lib/
│   │   └── db.ts               # MySQL connection pool + helper functions
│   ├── styles/
│   │   └── globals.css         # Tailwind + custom CSS components
│   └── types/
│       └── index.ts            # TypeScript type definitions
├── .env.example                # Template environment variables
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 🚀 Cara Menjalankan

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/yourrepo/baura-website.git
cd baura-website
npm install
```

### 2. Konfigurasi Environment

```bash
cp .env.example .env.local
# Edit .env.local dengan konfigurasi database dan SMTP Anda
```

### 3. Setup Database MySQL

```bash
# Buat database MySQL terlebih dahulu
mysql -u root -p -e "CREATE DATABASE baura_db CHARACTER SET utf8mb4;"
mysql -u root -p -e "CREATE USER 'baura_user'@'localhost' IDENTIFIED BY 'password_anda';"
mysql -u root -p -e "GRANT ALL PRIVILEGES ON baura_db.* TO 'baura_user'@'localhost';"

# Jalankan migrasi
npm run db:migrate
```

### 4. Jalankan Development Server

```bash
npm run dev
# Buka http://localhost:3000
```

### 5. Build untuk Production

```bash
npm run build
npm start
```

---

## 🗄️ Database Schema

| Tabel                | Deskripsi                              |
|----------------------|----------------------------------------|
| `products`           | Katalog produk ikan                    |
| `inquiries`          | Formulir permintaan penawaran          |
| `contacts`           | Pesan umum dari pengunjung             |
| `distribution_areas` | Area distribusi domestik & ekspor      |
| `certifications`     | Sertifikasi & legalitas perusahaan     |
| `team_members`       | Profil tim manajemen                   |

---

## 🔌 API Endpoints

| Method | Endpoint        | Deskripsi                      |
|--------|-----------------|--------------------------------|
| GET    | `/api/products` | Ambil daftar produk            |
| POST   | `/api/inquiry`  | Kirim permintaan penawaran     |
| POST   | `/api/contact`  | Kirim pesan kontak umum        |

### Query Parameters `/api/products`
- `?category=segar|beku|olahan|fillet` — filter per kategori
- `?featured=1` — hanya produk unggulan
- `?available=1` — hanya produk tersedia

---

## 🎨 Design System

| Warna        | Kode Tailwind     | Penggunaan                |
|--------------|-------------------|---------------------------|
| Ocean Deep   | `ocean-950`       | Background navbar         |
| Ocean Primary| `ocean-600`       | CTA buttons, links        |
| Ocean Light  | `ocean-50/100`    | Card backgrounds          |
| Sand Gold    | `sand-400/500`    | Accent, dividers, stars   |
| Emerald      | Tailwind default  | Status available, WA btn  |

**Font:**
- Display / Headings: **Playfair Display** (Google Fonts)
- Body: **DM Sans** (Google Fonts)

---

## 📦 Tech Stack

| Layer      | Teknologi             |
|------------|-----------------------|
| Framework  | Next.js 14 (App Router)|
| Styling    | Tailwind CSS 3        |
| Database   | MySQL 8.0+            |
| ORM/Query  | mysql2 (raw SQL)      |
| Language   | TypeScript            |
| Forms      | Native React state    |
| Icons      | Lucide React          |
| Animation  | CSS keyframes custom  |

---

## 📧 Konfigurasi Email (Opsional)

Untuk pengiriman notifikasi email saat ada inquiry baru, tambahkan config SMTP di `.env.local`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your_app_password
CONTACT_EMAIL=info@udbaura.com
```

Kemudian uncomment baris `sendInquiryEmail(...)` di `/api/inquiry/route.ts`.

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
# Tambahkan environment variables di Vercel Dashboard
```

### VPS / Server Sendiri
```bash
npm run build
pm2 start npm --name "baura-website" -- start
```

---

## 📋 Checklist Sebelum Launch

- [ ] Ganti placeholder nomor telepon dan email di Footer & Contact
- [ ] Update URL Google Maps embed di halaman Contact
- [ ] Upload foto produk ke `/public/images/products/`
- [ ] Konfigurasi domain di `next.config.js` dan metadata
- [ ] Setup SSL certificate
- [ ] Aktifkan fitur email notifikasi inquiry
- [ ] Test semua form di staging environment

---

## 🤝 Dibuat oleh

**WebSolutions Studio** — Mataram, Nusa Tenggara Barat  
Email: hello@websolutions.id

---

*Website ini dirancang khusus untuk UD. Baura, Labuhan Lombok, Lombok Timur.*
