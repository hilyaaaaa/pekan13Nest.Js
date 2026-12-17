# 707012500116_hilya kayla - REST API NestJS

Project REST API NestJS untuk tugas praktikum, menggunakan NestJS, TypeORM, dan MySQL. Nama folder project diubah menjadi `707012500116_hilya kayla`. PENTING: source API Laravel Modul 11 dan source ReactJS Modul 12 belum tersedia pada berkas yang diterima saat paket ini disusun. Karena itu nama field, beberapa route, dan format respons di bawah masih berupa rancangan awal dan wajib dicocokkan dengan project Modul 11/12 sebelum dikumpulkan.

## 1. Persiapan
- Node.js 18 atau lebih baru
- MySQL/MariaDB
- Postman (untuk pengujian)

## 2. Instalasi
```bash
npm install
```
Buat database `sipustaka_nest` (nama database ini dipertahankan karena diwajibkan pada instruksi praktikum) dengan menjalankan `database.sql` melalui phpMyAdmin atau MySQL. Sesuaikan `.env` dengan konfigurasi MySQL lokal.

## 3. Menjalankan
```bash
npm run start:dev
```
API berjalan di `http://localhost:3000/api`. TypeORM `synchronize` aktif untuk kebutuhan praktikum dan akan membuat tabel otomatis. Jangan gunakan `synchronize: true` pada produksi.

Pada aplikasi React, atur:
```env
VITE_API_URL=http://localhost:3000/api
```
Untuk request yang membutuhkan login, kirim header `Authorization: Bearer <access_token>`.

## 4. Rancangan field
- users: `id`, `name`, `email`, `password`, `created_at`, `updated_at`
- books: `id`, `title`, `author`, `publisher`, `publication_year`, `category`, `description`, `cover`, `created_at`, `updated_at`
- loans: `id`, `user_id`, `book_id`, `borrow_date`, `return_date`, `status`, `created_at`, `updated_at`

Relasi: User memiliki banyak Loan; Book memiliki banyak Loan; setiap Loan terhubung ke satu User dan satu Book.

## 5. Endpoint
Semua endpoint memakai prefix `/api`.

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| POST | `/auth/register` | Publik | Registrasi `{name,email,password}` |
| POST | `/auth/login` | Publik | Login `{email,password}`; menghasilkan `access_token` |
| GET | `/auth/me` | Token | Profil pengguna login |
| POST | `/auth/logout` | Token | Respons logout; hapus token di sisi frontend |
| GET | `/books` | Publik | Daftar buku |
| GET | `/books/:id` | Publik | Detail buku |
| GET | `/books/:id/cover` | Publik | Mengambil file cover |
| POST | `/books` | Token | Tambah buku; multipart field `cover` opsional |
| PATCH | `/books/:id` | Token | Ubah buku; multipart field `cover` opsional |
| DELETE | `/books/:id` | Token | Hapus buku |
| POST | `/loans` | Token | Pinjam buku `{book_id, borrow_date?}` |
| GET | `/loans` | Token | Daftar peminjaman milik pengguna login |
| PATCH | `/loans/:id/return` | Token | Ubah status menjadi `Dikembalikan` |
| DELETE | `/loans/:id` | Token | Hapus peminjaman milik sendiri |

Cover menerima JPG/JPEG/PNG dengan ukuran maksimal 2 MB. File tersimpan di `uploads/covers`.

## 6. Contoh pengujian Postman
1. Registrasi: `POST /api/auth/register`, JSON `{"name":"Hilya","email":"hilya@example.com","password":"rahasia123"}`.
2. Login: `POST /api/auth/login`, JSON `{"email":"hilya@example.com","password":"rahasia123"}`. Salin `access_token`.
3. Tambah buku: `POST /api/books`, pilih form-data, isi `title`, `author`, dan field `cover` bertipe File bila ada.
4. Lihat daftar: `GET /api/books`.
5. Pinjam buku: `POST /api/loans`, JSON `{"book_id":1}` dengan Bearer Token.
6. Lihat pinjaman: `GET /api/loans`.
7. Kembalikan: `PATCH /api/loans/1/return`.
8. Hapus pinjaman: `DELETE /api/loans/1`.

Uji juga respons 401 (tanpa token pada endpoint terlindungi), 403 (mencoba mengakses pinjaman pengguna lain), 404 (ID tidak ditemukan), 409 (email duplikat atau pinjaman aktif ganda), dan 422 (data tidak lolos validasi).

## 7. Catatan integrasi React
Project React perlu menggunakan nama field dan endpoint yang sama. Karena kode React Modul 12 belum tersedia, periksa pemanggilan API di frontend dan sesuaikan endpoint/field bila berbeda. Perubahan minimal yang diminta tugas adalah mengganti `VITE_API_URL`, tetapi kesesuaian penuh belum dapat dijamin tanpa kontrak API Laravel/React sebelumnya.


## Nama project dan database
- Folder project: `707012500116_hilya kayla`
- Nama paket Node.js: `707012500116_hilya-kayla`
- Nama database: `sipustaka_nest` (dipertahankan sesuai ketentuan modul, bukan nama folder project).
- Koleksi Postman: `postman_collection.json`. Import file ini melalui Postman → Import.
