# Setup Project Backend dengan Bun, ElysiaJS, Drizzle ORM, dan MySQL

## Ringkasan
Inisialisasi project backend baru di direktori root repository ini menggunakan **Bun** sebagai runtime & package manager, **ElysiaJS** sebagai web framework, **Drizzle ORM** sebagai ORM/query builder, dan **MySQL** sebagai database.

Dokumen ini merupakan panduan *high-level* untuk membuat fondasi/starter project yang rapi, modular, dan siap dikembangkan lebih lanjut.

---

## Tech Stack & Dependencies
- **Runtime & Package Manager:** Bun
- **Web Framework:** ElysiaJS (`elysia`)
- **ORM & Schema/Migration Tool:** Drizzle ORM (`drizzle-orm`) & Drizzle Kit (`drizzle-kit`)
- **Database & Driver:** MySQL (`mysql2`)

---

## Rencana Implementasi (High-Level)

### 1. Inisialisasi Project Bun
- [ ] Inisialisasi project baru menggunakan Bun di folder root ini.
- [ ] Pastikan konfigurasi dasar TypeScript (`tsconfig.json`) dan `package.json` sudah siap untuk pengembangan dengan Bun.
- [ ] Tambahkan `.gitignore` yang sesuai (minimal mengabaikan `node_modules/`, `.env`, dan output build jika ada).
- [ ] Buat `.env.example` untuk mendokumentasikan variabel lingkungan yang dibutuhkan (seperti port server dan kredensial/URL koneksi MySQL).

### 2. Instalasi Dependencies
- [ ] Pasang runtime dependencies: `elysia`, `drizzle-orm`, dan `mysql2`.
- [ ] Pasang development dependency: `drizzle-kit` (serta types yang dibutuhkan bila perlu).

### 3. Struktur Folder
- [ ] Susun struktur folder di dalam `src/` secara modular dan mudah dipahami, minimal memisahkan:
  - Entry point aplikasi (setup & startup server ElysiaJS).
  - Konfigurasi dan inisialisasi koneksi database (MySQL + Drizzle).
  - Definisi schema database Drizzle.
  - Routing/endpoint dasar.

### 4. Konfigurasi Database & Drizzle ORM
- [ ] Siapkan konfigurasi `drizzle.config.ts` dengan dialect MySQL yang mengarah ke folder/file schema dan output migrasi.
- [ ] Buat modul koneksi database menggunakan `drizzle-orm` + `mysql2` yang membaca konfigurasi dari environment variables (Bun mendukung `.env` secara bawaan).
- [ ] Buat satu contoh schema tabel sederhana untuk memvalidasi setup Drizzle (tidak perlu kompleks).
- [ ] Tambahkan script di `package.json` untuk menjalankan server development serta perintah Drizzle (misalnya `db:generate`, `db:migrate`, `db:push`, `db:studio`).

### 5. Setup Server ElysiaJS
- [ ] Konfigurasi instance server ElysiaJS agar berjalan pada port dari environment variable (dengan nilai default yang wajar, misal `3000`).
- [ ] Sediakan endpoint dasar untuk verifikasi:
  - Endpoint root (misal `GET /`) yang mengembalikan status aplikasi aktif.
  - Endpoint health check (misal `GET /health`) yang memverifikasi konektivitas ke database MySQL.

### 6. Dokumentasi Awal
- [ ] Buat `README.md` singkat yang menjelaskan:
  - Prasyarat (Bun dan instance MySQL aktif).
  - Cara instalasi dependency.
  - Cara konfigurasi `.env` dari `.env.example`.
  - Cara menjalankan migrasi/sinkronisasi schema dan menjalankan server development.

---

## Kriteria Selesai (Acceptance Criteria)
- [ ] Project berhasil diinisialisasi di folder ini tanpa error saat `bun install`.
- [ ] Server ElysiaJS dapat dijalankan dengan script development (misal `bun run dev`) dan merespons request HTTP dengan benar.
- [ ] Konfigurasi Drizzle ORM + MySQL valid, siap digunakan untuk generate/push schema, dan koneksi database dapat diverifikasi melalui endpoint health check.
- [ ] Tidak ada file sensitif (`.env`) yang ikut ter-commit; template `.env.example` tersedia.

---

## Batasan / Catatan
- Fokus hanya pada fondasi/boilerplate project yang bersih dan siap pakai; tidak perlu menambahkan fitur bisnis atau autentikasi pada tahap ini.
- Gunakan konvensi standar Bun + TypeScript dan jaga kode tetap sederhana agar mudah dilanjutkan pada task berikutnya.
