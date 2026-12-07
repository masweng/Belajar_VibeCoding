# Fitur Registrasi User Baru (`POST /api/users`)

## Ringkasan
Menambahkan fitur registrasi user baru ke project backend **Bun + ElysiaJS + Drizzle ORM + MySQL/MariaDB** yang sudah ada, meliputi penyesuaian tabel `users`, pembuatan layer *service* untuk logika bisnis (termasuk hashing password dengan **bcrypt**), serta pembuatan layer *route* untuk endpoint `POST /api/users`.

Dokumen ini disusun bertahap agar dapat langsung diimplementasikan dengan rapi dan minim ambiguitas.

---

## Spesifikasi Database

Perbarui definisi tabel `users` pada `src/db/schema.ts` agar memiliki struktur berikut:

| Kolom | Tipe Data | Keterangan |
| --- | --- | --- |
| `id` | `INT` | Primary Key, `AUTO_INCREMENT` |
| `name` | `VARCHAR(255)` | `NOT NULL` |
| `email` | `VARCHAR(255)` | `NOT NULL`, `UNIQUE` |
| `password` | `VARCHAR(255)` | `NOT NULL` (menyimpan hash **bcrypt**, bukan plain text) |
| `created_at` | `TIMESTAMP` | `NOT NULL`, `DEFAULT CURRENT_TIMESTAMP` |

> **Catatan Kompatibilitas MariaDB/MySQL:**
> Tetap gunakan `int("id").autoincrement().primaryKey()` dan `timestamp("created_at").default(sql\`CURRENT_TIMESTAMP\`).notNull()` agar tetap kompatibel dengan MariaDB (XAMPP) maupun MySQL.

---

## Spesifikasi API

- **Endpoint:** `POST /api/users`
- **Content-Type:** `application/json`

### Request Body
```json
{
  "name": "aweng",
  "email": "aweng@localhost",
  "password": "rahasia"
}
```

### Response Body (Sukses — HTTP `201 Created`)
```json
{
  "data": "ok"
}
```

### Response Body (Error: Email Sudah Terdaftar — HTTP `409 Conflict`)
```json
{
  "error": "email sudah terdaftar"
}
```

### Response Body (Error: Input Tidak Valid — HTTP `400 Bad Request`)
```json
{
  "error": "<pesan error validasi>"
}
```

> **Catatan Validasi Email:**
> Perhatikan bahwa contoh request menggunakan `"email": "aweng@localhost"`. Jangan gunakan validasi email yang terlalu ketat (seperti validator yang menolak domain tanpa TLD / `@localhost`). Cukup pastikan `name`, `email`, dan `password` bertipe `string` dan tidak kosong (serta opsional validasi dasar mengandung `@` untuk `email`).

---

## Struktur Folder & Konvensi Penamaan File

Di dalam folder `src/`, pisahkan tanggung jawab antara *routing* dan *business logic* dengan struktur berikut:

```text
src/
├── config/
│   └── env.ts
├── db/
│   ├── index.ts
│   └── schema.ts              # Perbarui tabel users di sini
├── routes/
│   ├── health.ts
│   ├── index.ts               # Daftarkan usersRoutes di sini
│   └── users-route.ts         # BARU: routing ElysiaJS khusus fitur users
├── services/
│   └── users-service.ts       # BARU: logic bisnis khusus fitur users
└── index.ts
```

**Aturan Pemisahan Layer:**
- `src/routes/<fitur>-route.ts`: Hanya menangani HTTP layer (definisi endpoint, validasi request body dengan `t` dari Elysia, memanggil fungsi di *service*, dan memetakan hasil/error ke HTTP status code serta format JSON response). **Jangan menulis query database langsung di file route.**
- `src/services/<fitur>-service.ts`: Menangani seluruh logika bisnis (pengecekan email duplikat, hashing password bcrypt, dan query insert ke database via Drizzle ORM).

---

## Tahapan Implementasi

### Tahap 1: Perbarui Schema Database & Sinkronkan Tabel
- [ ] Buka `src/db/schema.ts`.
- [ ] Ubah panjang kolom `name` dari `100` menjadi `255` (`varchar("name", { length: 255 }).notNull()`).
- [ ] Pastikan kolom `email` bertipe `varchar("email", { length: 255 }).notNull().unique()`.
- [ ] Tambahkan kolom `password` bertipe `varchar("password", { length: 255 }).notNull()`.
- [ ] Pastikan kolom `id` dan `created_at` tetap menggunakan definisi yang kompatibel dengan MariaDB/MySQL.
- [ ] Jalankan `bun run db:push` untuk memperbarui struktur tabel `users` di database MySQL/MariaDB.

### Tahap 2: Buat Service Registrasi User (`src/services/users-service.ts`)
- [ ] Buat folder `src/services/` dan file `src/services/users-service.ts`.
- [ ] Definisikan tipe input registrasi (`{ name: string; email: string; password: string }`).
- [ ] Buat custom error class (misalnya `EmailAlreadyExistsError`) atau mekanisme error yang jelas agar layer route dapat membedakan error email duplikat dari error internal server.
- [ ] Implementasikan fungsi registrasi (misal `registerUser(input)`):
  1. Bersihkan whitespace pada `name` dan `email` (`.trim()`, dan opsional `.toLowerCase()` untuk `email`).
  2. Cek ke tabel `users` menggunakan Drizzle (`eq(users.email, email)`) apakah email sudah terdaftar. Jika sudah ada, lempar error dengan pesan `"email sudah terdaftar"`.
  3. Hash `password` menggunakan algoritma **bcrypt** bawaan Bun:
     `await Bun.password.hash(input.password, { algorithm: "bcrypt", cost: 10 })`
     *(Tidak perlu menginstal package npm `bcrypt` tambahan karena Bun sudah menyediakannya secara native.)*
  4. Simpan record user baru (`name`, `email`, `password` yang sudah di-hash) ke tabel `users` menggunakan `db.insert(users).values(...)`.
  5. Tangani juga kemungkinan race condition / duplicate entry dari MySQL (`ER_DUP_ENTRY`) dan petakan menjadi error `"email sudah terdaftar"`.

### Tahap 3: Buat Route Registrasi User (`src/routes/users-route.ts`)
- [ ] Buat file `src/routes/users-route.ts`.
- [ ] Definisikan instance `Elysia` (misal `export const usersRoutes = new Elysia({ prefix: "/api/users" })` atau endpoint `.post("/api/users", ...)`).
- [ ] Tambahkan skema validasi `body` menggunakan `t.Object` dari `elysia` untuk memvalidasi `name`, `email`, dan `password` sebagai string wajib (tidak kosong).
- [ ] Di dalam handler:
  - Panggil `registerUser(body)` dari `../services/users-service`.
  - Jika berhasil, set status HTTP `201` dan kembalikan `{ data: "ok" }`.
  - Jika terjadi error email sudah terdaftar, set status HTTP `409` dan kembalikan `{ error: "email sudah terdaftar" }`.
  - Jika terjadi error validasi, set status HTTP `400` dan kembalikan `{ error: "..." }`.
- [ ] Daftarkan `usersRoutes` pada `src/routes/index.ts` menggunakan `.use(usersRoutes)`.

### Tahap 4: Verifikasi & Pengujian
- [ ] Jalankan `bun run typecheck` dan pastikan tidak ada error TypeScript.
- [ ] Pastikan server dapat dijalankan (`bun run dev`) tanpa error.
- [ ] Uji endpoint `POST /api/users` dengan body valid (`name: "aweng"`, `email: "aweng@localhost"`, `password: "rahasia"`):
  - Pastikan status HTTP `201` dan response JSON adalah `{ "data": "ok" }`.
- [ ] Uji kembali `POST /api/users` dengan email yang sama (`aweng@localhost`):
  - Pastikan status HTTP `409` dan response JSON adalah `{ "error": "email sudah terdaftar" }`.
- [ ] Cek data di tabel `users` pada database MySQL/MariaDB dan pastikan kolom `password` tersimpan dalam format hash bcrypt (diawali `$2b$` atau `$2a$`), **bukan** `"rahasia"`.
- [ ] Uji dengan body tidak lengkap / kosong dan pastikan mengembalikan status `400` dengan format `{ "error": "..." }`.

---

## Kriteria Selesai (Acceptance Criteria)
- [ ] Tabel `users` di `src/db/schema.ts` dan database memiliki kolom `id`, `name`, `email`, `password`, dan `created_at` sesuai spesifikasi.
- [ ] Struktur folder mengikuti konvensi `src/routes/users-route.ts` dan `src/services/users-service.ts` dengan pemisahan layer yang jelas.
- [ ] Endpoint `POST /api/users` mengembalikan `{ "data": "ok" }` saat registrasi berhasil.
- [ ] Endpoint `POST /api/users` mengembalikan `{ "error": "email sudah terdaftar" }` jika email sudah digunakan.
- [ ] Password tersimpan sebagai hash bcrypt menggunakan `Bun.password.hash(..., { algorithm: "bcrypt" })`.
- [ ] `bun run typecheck` lulus tanpa error dan endpoint existing (`GET /`, `GET /health`) tetap berfungsi normal.

---

## Batasan / Catatan
- Fokus hanya pada fitur registrasi user (`POST /api/users`); belum perlu menambahkan fitur login, JWT/session, get/update/delete user, atau verifikasi email.
- Jangan menginstal library hashing eksternal yang memerlukan kompilasi native (`bcrypt`); gunakan `Bun.password.hash` bawaan Bun.
- Jangan mengubah atau menghapus endpoint `GET /` dan `GET /health` yang sudah ada.
