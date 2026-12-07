# Belajar VibeCoding — Bun + ElysiaJS + Drizzle ORM + MySQL

Starter project backend menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Tech Stack
- **Runtime & Package Manager:** [Bun](https://bun.sh/)
- **Web Framework:** [ElysiaJS](https://elysiajs.com/)
- **ORM & Migration Tool:** [Drizzle ORM](https://orm.drizzle.team/) & `drizzle-kit`
- **Database:** MySQL (`mysql2`)

## Struktur Project

```text
├── src/
│   ├── config/
│   │   └── env.ts          # Konfigurasi environment variables
│   ├── db/
│   │   ├── index.ts        # Inisialisasi pool MySQL & instance Drizzle
│   │   └── schema.ts       # Definisi schema tabel Drizzle
│   ├── routes/
│   │   ├── health.ts       # Endpoint health check & cek koneksi MySQL
│   │   └── index.ts        # Registrasi route utama
│   └── index.ts            # Entry point server ElysiaJS
├── drizzle.config.ts       # Konfigurasi Drizzle Kit (dialect MySQL)
├── .env.example            # Contoh konfigurasi environment
├── package.json
└── tsconfig.json
```

## Prasyarat
1. **Bun** sudah terpasang (`bun --version`).
2. **MySQL** sudah berjalan (misalnya melalui XAMPP / MySQL Server lokal) dan database tujuan sudah dibuat (contoh: `belajar_vibecoding`).

## Cara Menjalankan Project

### 1. Instalasi Dependency
```bash
bun install
```

### 2. Konfigurasi Environment Variable
Salin file `.env.example` menjadi `.env`, lalu sesuaikan kredensial MySQL Anda:

```bash
cp .env.example .env
```

Pada PowerShell (Windows):
```powershell
Copy-Item .env.example .env
```

Contoh isi `.env`:
```env
PORT=3000
DATABASE_URL="mysql://root:@localhost:3306/belajar_vibecoding"
```

### 3. Sinkronisasi / Migrasi Schema Database
Untuk langsung mendorong (*push*) schema ke database MySQL saat development:
```bash
bun run db:push
```

Atau menggunakan alur file migrasi SQL:
```bash
bun run db:generate
bun run db:migrate
```

Membuka Drizzle Studio untuk melihat isi database:
```bash
bun run db:studio
```

### 4. Menjalankan Server Development
```bash
bun run dev
```

Server akan berjalan secara default di `http://localhost:3000`.

## Daftar Endpoint Awal
- `GET /` — Memastikan server ElysiaJS aktif.
- `GET /health` — Memeriksa status aplikasi beserta konektivitas ke database MySQL.
