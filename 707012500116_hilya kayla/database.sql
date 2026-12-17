CREATE DATABASE IF NOT EXISTS sipustaka_nest CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sipustaka_nest;
-- Tabel dibuat otomatis oleh TypeORM karena synchronize=true pada tahap praktikum.
-- Struktur konseptual: users (1:N loans), books (1:N loans), loans (FK user_id dan book_id).
