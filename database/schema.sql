-- =============================================
-- UD. BAURA DATABASE SCHEMA
-- MySQL 8.0+
-- =============================================

CREATE DATABASE IF NOT EXISTS baura_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE baura_db;

-- ─────────────────────────────────────────────
-- TABEL: products (katalog produk ikan)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug          VARCHAR(100)  NOT NULL UNIQUE,
  name_id       VARCHAR(150)  NOT NULL COMMENT 'Nama produk (Bahasa Indonesia)',
  name_en       VARCHAR(150)  NOT NULL COMMENT 'Nama produk (English)',
  category      ENUM('segar','beku','olahan','fillet') NOT NULL DEFAULT 'segar',
  description_id TEXT          COMMENT 'Deskripsi produk (Bahasa Indonesia)',
  description_en TEXT          COMMENT 'Deskripsi produk (English)',
  image_url     VARCHAR(500),
  min_order_kg  DECIMAL(10,2) DEFAULT 10.00 COMMENT 'Minimum order dalam kg',
  price_range   VARCHAR(100)  COMMENT 'Rentang harga (misal: Rp 35.000 - 45.000/kg)',
  availability  ENUM('available','seasonal','unavailable') DEFAULT 'available',
  is_featured   TINYINT(1)    DEFAULT 0,
  is_active     TINYINT(1)    DEFAULT 1,
  created_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_featured (is_featured),
  INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────
-- TABEL: inquiries (formulir permintaan penawaran)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS inquiries (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  company_name  VARCHAR(200)  NOT NULL COMMENT 'Nama perusahaan/pembeli',
  contact_name  VARCHAR(150)  NOT NULL COMMENT 'Nama PIC',
  email         VARCHAR(255)  NOT NULL,
  phone         VARCHAR(30)   NOT NULL,
  country       VARCHAR(100)  NOT NULL DEFAULT 'Indonesia',
  inquiry_type  ENUM('domestic','export','partnership') NOT NULL DEFAULT 'domestic',
  products_interested TEXT    COMMENT 'Produk yang diminati (JSON array of product ids)',
  quantity_kg   DECIMAL(10,2) COMMENT 'Estimasi kebutuhan per bulan (kg)',
  message       TEXT          NOT NULL,
  status        ENUM('new','in_review','replied','closed') DEFAULT 'new',
  ip_address    VARCHAR(45),
  created_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_type (inquiry_type),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────
-- TABEL: contacts (pesan dari halaman kontak)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contacts (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(150) NOT NULL,
  email       VARCHAR(255) NOT NULL,
  phone       VARCHAR(30),
  subject     VARCHAR(255) NOT NULL,
  message     TEXT         NOT NULL,
  is_read     TINYINT(1)   DEFAULT 0,
  replied_at  TIMESTAMP    NULL,
  ip_address  VARCHAR(45),
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_read (is_read),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────
-- TABEL: distribution_areas (area distribusi)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS distribution_areas (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  city_id    VARCHAR(10)  COMMENT 'Nama kota',
  city_name  VARCHAR(100) NOT NULL,
  region     VARCHAR(100) NOT NULL,
  country    VARCHAR(100) NOT NULL DEFAULT 'Indonesia',
  area_type  ENUM('domestic','export') NOT NULL DEFAULT 'domestic',
  is_active  TINYINT(1)   DEFAULT 1,
  created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────
-- TABEL: team_members (profil tim/manajemen)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS team_members (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(150) NOT NULL,
  position_id VARCHAR(200) NOT NULL COMMENT 'Jabatan (Bahasa Indonesia)',
  position_en VARCHAR(200) NOT NULL COMMENT 'Position (English)',
  bio_id      TEXT,
  bio_en      TEXT,
  image_url   VARCHAR(500),
  sort_order  INT          DEFAULT 0,
  is_active   TINYINT(1)   DEFAULT 1,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────
-- TABEL: certifications (sertifikasi & dokumen)
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS certifications (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(200) NOT NULL,
  issuer       VARCHAR(200),
  issued_year  YEAR,
  expires_year YEAR,
  cert_number  VARCHAR(100),
  image_url    VARCHAR(500),
  is_active    TINYINT(1)   DEFAULT 1,
  created_at   TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────
-- SEED DATA: Produk Unggulan
-- ─────────────────────────────────────────────
INSERT INTO products (slug, name_id, name_en, category, description_id, description_en, min_order_kg, price_range, availability, is_featured) VALUES
('ikan-tuna-segar',     'Ikan Tuna Segar',    'Fresh Tuna',         'segar',  'Tuna segar berkualitas tinggi langsung dari nelayan. Cocok untuk kebutuhan restoran, hotel, dan ekspor. Ditangani dengan standar higienis yang ketat untuk menjaga kesegaran optimal.', 'High-quality fresh tuna directly from fishermen. Ideal for restaurants, hotels, and export needs. Handled with strict hygienic standards to maintain optimal freshness.', 100, 'Rp 35.000 – 55.000/kg', 'available', 1),
('fillet-tuna',         'Fillet Tuna',        'Tuna Fillet',        'fillet', 'Fillet tuna siap olah yang telah melalui proses pembersihan dan pemotongan profesional. Bebas tulang, higienis, dan siap untuk diolah menjadi sashimi, sushi, atau masakan premium lainnya.', 'Ready-to-process tuna fillet professionally cleaned and cut. Boneless, hygienic, and ready to be prepared into sashimi, sushi, or other premium dishes.', 50, 'Rp 55.000 – 75.000/kg', 'available', 1),
('ikan-cakalang',       'Ikan Cakalang',      'Skipjack Tuna',      'segar',  'Cakalang segar tangkapan nelayan lokal Lombok Timur. Dagingnya padat dan kaya nutrisi, cocok untuk berbagai olahan kuliner tradisional maupun modern.', 'Fresh skipjack tuna caught by local East Lombok fishermen. Dense, nutrient-rich flesh, suitable for various traditional and modern culinary preparations.', 100, 'Rp 20.000 – 30.000/kg', 'available', 1),
('ikan-kakap-merah',    'Ikan Kakap Merah',   'Red Snapper',        'segar',  'Kakap merah premium dengan daging putih bersih dan rasa yang khas. Diminati oleh restoran fine dining dan buyer ekspor karena presentasinya yang elegan.', 'Premium red snapper with clean white flesh and distinctive flavor. Sought after by fine dining restaurants and export buyers for its elegant presentation.', 50, 'Rp 45.000 – 65.000/kg', 'seasonal', 1),
('baby-tuna',           'Baby Tuna',          'Baby Tuna',          'segar',  'Baby tuna dengan ukuran kompak, cocok untuk kebutuhan katering dan restoran. Tekstur daging yang lembut dan rasa yang lebih ringan dibanding tuna dewasa.', 'Compact-sized baby tuna, perfect for catering and restaurant needs. Tender flesh with a milder flavor compared to adult tuna.', 50, 'Rp 25.000 – 35.000/kg', 'available', 0),
('ikan-layang',         'Ikan Layang',        'Indian Mackerel',    'segar',  'Ikan layang segar dengan kandungan omega-3 tinggi. Banyak diminati untuk kebutuhan produksi ikan kaleng, tepung ikan, dan konsumsi rumah tangga.', 'Fresh mackerel with high omega-3 content. Widely sought for canned fish production, fish meal, and household consumption.', 200, 'Rp 12.000 – 18.000/kg', 'available', 0),
('tuna-beku',           'Tuna Beku',          'Frozen Tuna',        'beku',   'Tuna yang dibekukan dengan teknologi blast freezing untuk mempertahankan kualitas dan nutrisi. Ideal untuk distribusi jarak jauh ke luar Lombok dan ekspor.', 'Tuna frozen with blast freezing technology to preserve quality and nutrition. Ideal for long-distance distribution outside Lombok and export.', 100, 'Rp 30.000 – 50.000/kg', 'available', 0);

-- Seed distribution areas
INSERT INTO distribution_areas (city_name, region, country, area_type) VALUES
('Bali',       'Bali',             'Indonesia', 'domestic'),
('Surabaya',   'Jawa Timur',       'Indonesia', 'domestic'),
('Jakarta',    'DKI Jakarta',      'Indonesia', 'domestic'),
('Mataram',    'Nusa Tenggara Barat', 'Indonesia', 'domestic'),
('Makassar',   'Sulawesi Selatan', 'Indonesia', 'domestic'),
('Tokyo',      'Kanto',            'Japan',     'export'),
('Osaka',      'Kansai',           'Japan',     'export'),
('Singapore',  'Singapore',        'Singapore', 'export'),
('Seoul',      'Seoul',            'South Korea', 'export');

-- Seed certifications
INSERT INTO certifications (name, issuer, issued_year, cert_number) VALUES
('Sertifikat Kelayakan Usaha Perikanan', 'Dinas Kelautan dan Perikanan Lombok Timur', 2001, 'SKU/DKP/LOTIM/001/2001'),
('Sertifikat Cara Penanganan Ikan yang Baik (CPIB)', 'Badan Karantina Ikan, Pengendalian Mutu dan Keamanan Hasil Perikanan', 2015, 'CPIB/BKIPM/2015/089'),
('Sertifikat Halal', 'Majelis Ulama Indonesia (MUI) NTB', 2018, 'MUI/NTB/2018/0234'),
('Izin PIRT', 'Dinas Kesehatan Lombok Timur', 2019, 'PIRT/DK/LOTIM/2019/456');
