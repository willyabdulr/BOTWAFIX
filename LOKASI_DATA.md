# Lokasi Penyimpanan Data Bot

## 1. Session / Auth WhatsApp (Login QR)

- **Folder:** `./session/` (atau nama di `global.session` di `setting/config.js`)
- Isi: credential login WhatsApp (auth key, dll). Jangan dihapus jika bot sudah scan QR dan mau tetap login.
- Jika mau scan QR lagi dari awal: hapus folder `session` lalu jalankan bot.

---

## 2. Data Bot (folder `src/`)

Semua file JSON di bawah ini disimpan di `**./src/`**:


| File                              | Isi                                   |
| --------------------------------- | ------------------------------------- |
| `user.json`                       | Data user / signup                    |
| `banned.json`                     | User yang diblokir                    |
| `balance.json`                    | Saldo user                            |
| `limit.json`                      | Limit penggunaan                      |
| `glimit.json`                     | Limit global                          |
| `gold.json`                       | Role/status gold                      |
| `silver.json`                     | Role/status silver                    |
| `premium.json`                    | User premium                          |
| `role/patner.json`                | Role patner                           |
| `role/vip.json`                   | Role VIP                              |
| `role/vvip.json`                  | Role VVIP                             |
| `role/premium.json`               | Role premium                          |
| `sewa.json`                       | Data sewa grup & expired              |
| `set_bot.json`                    | Pengaturan bot                        |
| `set_welcome.json`                | Teks welcome grup                     |
| `set_left.json`                   | Teks left grup                        |
| `set_open.json`                   | Teks buka (open)                      |
| `set_close.json`                  | Teks tutup (close)                    |
| `set_done.json`                   | Teks done                             |
| `set_proses.json`                 | Teks proses                           |
| `welcome.json`                    | Daftar grup aktif welcome             |
| `left.json`                       | Daftar grup aktif left                |
| `antilink.json`, `antilink2.json` | Setting antilink                      |
| `antiwame.json`, `antiwame2.json` | Setting anti nomor WA                 |
| `simisimi.json`                   | Setting simi/simi                     |
| `responbot.json`                  | Respon bot                            |
| `db_list.json`                    | DB list response                      |
| `opengc.json`                     | Grup open                             |
| `validasi.json`                   | Data validasi                         |
| `userhit.json`                    | Hit user                              |
| `profit.json`                     | Data profit                           |
| Lainnya                           | Sesuai fitur (pay, list-message, dll) |


---

## 3. Data Panel (folder `db/panel/`)

- **Folder:** `./db/panel/`
- `expired.json` – Data expired panel
- `invoice.json` – Invoice
- `suspen.json` – Suspensi

---

## Ringkasan path

- **Session (QR):** `c:\Users\Hasbi\Desktop\BOTWAFIX\session\`
- **Data bot:** `c:\Users\Hasbi\Desktop\BOTWAFIX\src\`
- **Data panel:** `c:\Users\Hasbi\Desktop\BOTWAFIX\db\panel\`

