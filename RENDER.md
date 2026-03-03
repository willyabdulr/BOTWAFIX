# Langkah Menjalankan Bot di Render

Panduan ini **hanya** untuk deploy dan menjalankan bot WA di [Render](https://render.com) (Background Worker, 24 jam).

---

## 1. Push project ke GitHub

1. Buka [github.com](https://github.com) dan login.
2. Klik **New repository**.
3. Isi nama repo (misal: `BOTWAFIX`), lalu **Create repository**.
4. Di PC, buka folder project (BOTWAFIX), lalu di terminal:

```bash
cd BOTWAFIX
git init
git add .
git commit -m "Deploy ke Render"
git branch -M main
git remote add origin https://github.com/USERNAME/BOTWAFIX.git
git push -u origin main
```

*(Ganti `USERNAME` dan `BOTWAFIX` dengan username GitHub dan nama repo Anda.)*

---

## 2. Daftar / login Render

1. Buka [render.com](https://render.com).
2. Klik **Get Started** atau **Login**.
3. Login dengan **GitHub** (authorize agar Render bisa akses repo).

---

## 3. Buat Background Worker

1. Di dashboard Render, klik **New +** → **Background Worker**.
2. Di **Connect a repository**, pilih repo BOTWAFIX (atau nama repo Anda). Kalau belum kelihatan, klik **Configure account** dan hubungkan GitHub.
3. Isi:
   - **Name:** `botwa-fix` (atau nama lain).
   - **Region:** pilih terdekat (misal Singapore).
   - **Branch:** `main`.
   - **Runtime:** `Node`.
   - **Build Command:**  
     `npm install --legacy-peer-deps`
   - **Start Command:**  
     `npm start`
4. **Plan:** biarkan **Free**.
5. Klik **Create Background Worker**.

---

## 4. Tunggu build & deploy

1. Render akan **build** dulu (install dependency), lalu **start** bot.
2. Buka tab **Logs** di halaman service tersebut.
3. Tunggu sampai di log muncul tulisan dan **QR code** (bentuk kotak-kotak di log).

---

## 5. Scan QR dari Logs

1. Di HP: buka **WhatsApp** → **Pengaturan (Settings)** → **Linked Devices** → **Link a device**.
2. Pilih **Link with phone number** (atau opsi link device).
3. Di PC/laptop: buka **Logs** Render, perbesar/zoom agar QR code di log terlihat jelas.
4. Scan **QR code yang tampil di log** dengan HP (layar HP mengarah ke layar yang menampilkan log).
5. Setelah berhasil, bot status **Connected** dan siap dipakai.

---

## 6. Cek bot jalan

- Bot jalan 24 jam selama service Render aktif.
- Setiap kali Anda **redeploy** atau service **restart**, di free tier folder `session` hilang → harus **scan QR lagi** lewat Logs (langkah 4–5).

---

## Ringkasan

| Langkah | Yang dilakukan |
|--------|----------------|
| 1 | Push project ke GitHub |
| 2 | Login Render (pakai GitHub) |
| 3 | New → Background Worker, connect repo, Build: `npm install --legacy-peer-deps`, Start: `npm start` |
| 4 | Tunggu build & deploy, buka **Logs** |
| 5 | Scan QR yang muncul di Logs dari HP |
| 6 | Bot jalan 24 jam; setiap restart/redeploy → scan QR lagi |

---

## Pakai Blueprint (opsional)

Kalau di repo sudah ada file **`render.yaml`**:

1. Di Render: **New +** → **Blueprint**.
2. Pilih repo BOTWAFIX.
3. Render baca `render.yaml` dan buat Background Worker otomatis. Setelah itu tetap ikuti **Langkah 4–5** (lihat Logs dan scan QR).

---

## Troubleshooting di Render

- **QR tidak muncul di log**  
  Tunggu 1–2 menit setelah deploy. Kalau belum ada, cek **Logs** dari awal; kadang QR muncul setelah baris “Connecting…”.

- **Build gagal**  
  Pastikan **Build Command** persis: `npm install --legacy-peer-deps`. Cek juga repo berisi `package.json` dan `index.js`.

- **Bot putus / harus scan QR lagi**  
  Di free tier, setiap restart atau redeploy session hilang. Ini batasan Render free; scan QR lagi lewat Logs.
