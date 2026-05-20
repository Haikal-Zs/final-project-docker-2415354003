# final-project-docker-2415354015

# Laporan Hasil Praktikum: Final Project Aplikasi Berbasis Container

## Identitas Mahasiswa

- **Nama:** Haikal Raju
- **NIM:** 2415354003
- **Kelas/Rombel:** TRPL C
- **Tanggal Praktikum:** 20 Mei 2026

---

## Teknologi & Tools yang Digunakan

- **Sistem Operasi:** Windows 10
- **Containerization:** Docker
- **Bahasa Pemrograman / Framework:** Node.js Express
- **Tools Lain:** VS Code, Git, Postman

---

## Langkah-Langkah Praktikum & Dokumentasi

### Langkah 1: Membuat Volume

Membuat volume yang digunakan untuk menyimpan data MySQL agar data tetap tersimpan meskipun container dihentikan.

```bash
docker volume create project-db
```

**Dokumentasi/Screenshot:**
![Volume berhasil di buat](img/volume1.png)

---

### Langkah 2: Docker Compose

Menjalankan project menggunakan file docker-compose.yml. Docker akan otomatis membuat container, network, dan volume yang dibutuhkan.
```bash
docker compose up -d --build
```

**Dokumentasi/Screenshot:**
![compose berhasil](img/foto2.png)

---

### Langkah 3: Pengujian Endpoint

Melakukan pengujian endpoint API menggunakan Postman untuk memastikan fitur CRUD berjalan.

**ENPOINT 1, GET:**
Endpoint : /users
![Response](img/get.png)

**ENPOINT 2, POST:**
Endpoint : /users
![Request](img/get.png)
![Response](img/postAll.png)
![Check get all](img/postAll.png)

**ENPOINT 3, PUT:**
Endpoint : /users/:id
id = 1
![Request](img/putAll.png)
![Response](img/putAll.png)
![Check get all](img/putAll.png)

**ENPOINT 4, DELETE:**
Endpoint : /users/:id
id = 4
![Response](img/deleteAll.png)
![Check get all](img/deleteAll.png)
---

## Kesimpulan

Praktikum berhasil dilakukan dengan menjalankan aplikasi Node.js dan MySQL menggunakan Docker Compose. Seluruh endpoint CRUD berhasil diuji menggunakan Postman dan image project berhasil diupload ke Docker Hub.