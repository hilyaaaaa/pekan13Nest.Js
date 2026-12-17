# Daftar Pengujian dan Bukti Screenshot

Ambil screenshot dari Postman setelah setiap pengujian berhasil. Simpan di folder `docs/screenshot/` sebelum laporan dikumpulkan.

| No. | Pengujian | Hasil yang diharapkan |
|---|---|---|
| 1 | Register dengan data valid | 201, akun dibuat |
| 2 | Register email yang sama | 409 Conflict |
| 3 | Login dengan akun valid | 201, access_token tersedia |
| 4 | Login password salah | 401 Unauthorized |
| 5 | GET /auth/me tanpa token | 401 Unauthorized |
| 6 | GET /books | 200, daftar buku |
| 7 | GET detail buku dengan ID tidak ada | 404 Not Found |
| 8 | Tambah buku tanpa token | 401 Unauthorized |
| 9 | Tambah buku dengan data tidak valid | 422 Unprocessable Entity |
| 10 | Upload cover JPG/PNG maksimal 2 MB | File tersimpan dan endpoint cover dapat diakses |
| 11 | Upload file bukan gambar / lebih dari 2 MB | Ditolak |
| 12 | Pinjam buku dengan token | Data pinjaman dibuat |
| 13 | Meminjam buku sama saat masih Dipinjam | 409 Conflict |
| 14 | Mengakses/menghapus pinjaman pengguna lain | 403 Forbidden |
| 15 | Mengembalikan pinjaman sendiri | Status menjadi Dikembalikan |

Catatan: endpoint logout pada implementasi ini bersifat stateless JWT. Frontend wajib menghapus token setelah menerima respons logout.
