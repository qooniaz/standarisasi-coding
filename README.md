# Shopping Cart

Proyek ini dibuat untuk memenuhi tugas praktikum Standarisasi Coding. Proyek menggunakan JavaScript dan Jest untuk menguji fungsi keranjang belanja.

## Fitur

- Menambahkan barang ke keranjang.
- Mengurangi jumlah barang di keranjang.
- Menghapus barang dari keranjang.
- Menghitung subtotal belanja.
- Menghitung total belanja dengan diskon dan pajak.
- Menghitung jumlah barang.
- Mengosongkan keranjang.

## Teknologi

- JavaScript
- Node.js
- Jest
- ESLint
- Prettier
- Husky
- lint-staged
- GitHub Actions

## Instalasi

Clone repository, kemudian jalankan:

```bash
npm install
```

## Menjalankan Pengujian

```bash
npm test
```

## Pengujian dengan Coverage

```bash
npm test -- --coverage
```

```bash
npm run coverage:check
```

## Pemeriksaan Kode

Menjalankan ESLint:

```bash
npm run lint
```

Memeriksa format kode:

```bash
npm run format:check
```

## Pre-commit Hook

Proyek menggunakan Husky dan lint-staged untuk menjalankan pemeriksaan ESLint dan Prettier secara otomatis sebelum commit. Jika ditemukan kesalahan pada kode, proses commit akan dihentikan sampai kesalahan diperbaiki.

## CI Pipeline

GitHub Actions digunakan untuk menjalankan pemeriksaan otomatis, meliputi:

- Checkout repository.
- Setup Node.js.
- Install dependencies.
- Menjalankan ESLint.
- Memeriksa format dengan Prettier.
- Menjalankan pengujian Jest.
- Memeriksa coverage threshold.
- Mengunggah laporan coverage sebagai artifact.

## Coverage Threshold

Batas minimal coverage ditetapkan sebesar 80% untuk:

- Branches
- Functions
- Lines
- Statements

## Hasil Pengujian

Proyek memiliki 19 test case yang berhasil dijalankan. Hasil coverage mencapai 100% pada statements, functions, dan lines, serta 96,87% pada branches. Seluruh hasil tersebut telah memenuhi coverage threshold minimal 80%.
