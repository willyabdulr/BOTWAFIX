# Cara Menjalankan Bot WA

## Persyaratan
- **Node.js** versi 16 atau lebih baru (disarankan 18/20)
- **npm** (biasanya sudah ikut Node.js)

---

## Di PC (Windows / Linux / Mac)

### 1. Buka folder project
```bash
cd BOTWAFIX
```
*(Sesuaikan path-nya, contoh: `cd C:\Users\Hasbi\Desktop\BOTWAFIX` di Windows)*

### 2. Pasang dependency (cukup sekali, atau setelah clone/update)
```bash
npm install
```

### 3. Jalankan bot
```bash
npm start
```
atau:
```bash
node index.js
```

### 4. Scan QR Code
- Muncul QR di terminal → buka **WhatsApp** di HP → **Settings (Pengaturan)** → **Linked Devices** → **Link a device** → scan QR tersebut.
- Setelah berhasil, bot jalan dan tidak perlu scan lagi (kecuali session dihapus).

### Menghentikan bot
- Di terminal: tekan **Ctrl + C**.

---

## Di Termux (Android)

### 1. Buka Termux, masuk ke folder bot
```bash
cd ~/BOTWAFIX
```
*(Kalau bot ada di folder lain, sesuaikan path-nya)*

### 2. Pasang dependency (cukup sekali)
```bash
npm install
```

### 3. Jalankan bot
```bash
npm start
```
atau:
```bash
node index.js
```

### 4. Scan QR Code
- QR muncul di layar Termux.
- Buka **WhatsApp** di HP → **Pengaturan** → **Linked Devices** → **Link a device** → scan QR di Termux.

### Menghentikan bot di Termux
- Tekan **Ctrl + C** di Termux (bisa pakai volume + C di keyboard on-screen).

### Session dari PC → langsung jalan di Termux (tanpa scan QR lagi)

Setelah bot **Connected** di PC, agar bisa langsung jalan di Termux tanpa scan QR:

**1. Stop bot di PC**  
Tekan **Ctrl + C** di terminal PC (jangan biarkan bot tetap jalan).

**2. Zip folder session di PC**  
- Buka folder: `C:\Users\Hasbi\Desktop\BOTWAFIX\`  
- Klik kanan folder **`session`** → **Send to** → **Compressed (zipped) folder**  
- Hasilnya: `session.zip`

**3. Kirim session.zip ke HP**  
- **Google Drive:** Upload `session.zip` ke Drive, di HP buka Drive lalu download.  
- **Telegram:** Kirim `session.zip` ke “Saved Messages” atau ke nomor sendiri, di HP buka lalu download.  
- **USB:** Colok HP ke PC, copy `session.zip` ke folder Download di HP.

**4. Di Termux (HP)**  
Jalankan perintah ini satu per satu:

```bash
cd ~/BOTWAFIX
rm -rf session
# Extract session.zip ke sini (lihat cara di bawah)
npm start
```

**Cara extract session.zip di HP:**  
- Jika `session.zip` ada di **Download**:  
  `unzip /sdcard/Download/session.zip -d ~/BOTWAFIX/`  
  (Kalau path beda, sesuaikan. Install unzip dulu jika perlu: `pkg install unzip`)  
- Atau: buka file manager, extract `session.zip` lalu **pindahkan isi folder session** (bukan folder session.zip) ke `~/BOTWAFIX/` sehingga isi ada di `~/BOTWAFIX/session/`.

**5. Pastikan struktur di Termux**  
Harus ada folder `~/BOTWAFIX/session/` berisi file seperti `creds.json`, `app-state-sync-*.json`, `session-*.json`, dll.

**6. Jalankan bot**  
```bash
cd ~/BOTWAFIX
npm start
```  
Bot akan connect **tanpa QR** (pakai session dari PC).

**Penting:** Jangan jalankan bot di PC dan Termux bersamaan. Satu session = satu yang jalan (PC **atau** Termux).

---

### Ringkas: PC sudah Connected → mau pindah ke Termux

| Langkah | Yang dilakukan |
|--------|----------------|
| 1 | PC: Ctrl+C (stop bot) |
| 2 | PC: zip folder `session` → dapat `session.zip` |
| 3 | Kirim `session.zip` ke HP (Drive/Telegram/USB) |
| 4 | Termux: `cd ~/BOTWAFIX` lalu `rm -rf session` |
| 5 | Extract `session.zip` ke `~/BOTWAFIX/` (hingga ada folder `session` dan isinya) |
| 6 | Termux: `npm start` → bot connect tanpa scan QR |

---

### Agar bot tetap jalan setelah Termux ditutup (opsional)
Pakai **tmux** atau **screen**:

**Pakai tmux:**
```bash
pkg install tmux
tmux new -s bot
cd ~/BOTWAFIX
npm start
```
- Lepas dari tmux: **Ctrl + B** lalu **D**.
- Masuk lagi: `tmux attach -t bot`.

**Pakai screen:**
```bash
pkg install screen
screen -S bot
cd ~/BOTWAFIX
npm start
```
- Lepas: **Ctrl + A** lalu **D**.
- Masuk lagi: `screen -r bot`.

---

## Menjalankan di Render

Langkah lengkap **hanya untuk Render** (push repo, buat Background Worker, scan QR dari Logs): lihat **[RENDER.md](RENDER.md)**.

---

## Ringkasan perintah

| Aksi              | PC / Termux      |
|-------------------|------------------|
| Pasang dependency | `npm install`    |
| Jalankan bot      | `npm start` atau `node index.js` |
| Stop bot          | **Ctrl + C**     |

## Troubleshooting

- **"node: command not found"**  
  Pasang Node.js dulu (di Termux: `pkg install nodejs`).

- **QR tidak muncul / error koneksi**  
  Hapus folder `session` lalu jalankan lagi dan scan QR baru.

- **Di Termux selalu error 405 / putus terus**  
  Buat session di PC dulu (scan QR di PC), lalu copy seluruh folder `session` ke `~/BOTWAFIX/` di HP. Jalankan bot di Termux; tidak perlu scan QR lagi (lihat bagian "Session dari PC → timpa di Termux" di atas).

- **Port already in use**  
  Ubah port di `index.js` (variabel `process.env.PORT || 3000`) atau matikan aplikasi yang pakai port yang sama.
