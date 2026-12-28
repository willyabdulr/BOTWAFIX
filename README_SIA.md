# BOTWAFIX - SIA Akademik Integration

## Quick Start Guide

### Prerequisites

- Node.js 16+ installed
- WhatsApp account for bot
- Laravel Backend running

### Installation

```bash
cd D:\laragon\www\BOTWAFIX

# Install dependencies (if not already)
npm install

# Start the SIA webhook server (the process used by Railway)
npm start
```

### First Time Setup

1. **Scan QR Code**
   - Run `node sia-webhook.js`
   - Scan QR code with WhatsApp
   - Wait for "✅ WhatsApp connected successfully!"

2. **Session Saved**
   - Session will be saved in `./session` folder
   - Next time no need to scan QR again
   - Session persists across restarts

### Configuration

Create `.env` file (optional):

```env
WEBHOOK_PORT=3001
SESSION_PATH=./session
BOTWAFIX_API_KEY=replace-with-a-long-random-secret
QR_VIEW_TOKEN=replace-with-a-separate-qr-view-token
SIA_STATUS_WEBHOOK_URL=https://sia-akademik-production.up.railway.app/api/whatsapp/botwafix/status
```

### Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Check service status |
| `/webhook/attendance` | POST | Receive attendance notification |
| `/webhook/change-request` | POST | Receive change request update |
| `/test/send` | POST | Send test message |

### Testing

**1. Health Check:**
```bash
curl http://localhost:3001/health
```

**2. Test Message:**
```bash
curl -X POST http://localhost:3001/test/send \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "081234567890",
    "message": "Test dari BOTWAFIX"
  }'
```

**3. Test Attendance Webhook:**
```bash
curl -X POST http://localhost:3001/webhook/attendance \
  -H "Content-Type: application/json" \
  -d '{
    "student_name": "Budi Santoso",
    "class_name": "X IPA 1",
    "subject_name": "Matematika",
    "status": "present",
    "date": "19-01-2025",
    "note": "",
    "parent_phone": "081234567890"
  }'
```

### Integration with Laravel Backend

Backend will automatically call this webhook when teacher submits attendance.

**Backend Configuration (.env):**
```env
WHATSAPP_PROVIDER=botwafix
BOTWAFIX_WEBHOOK_URL=https://your-botwafix-domain.up.railway.app/webhook/attendance
BOTWAFIX_API_KEY=the-same-secret-as-BOTWAFIX
```

After deployment, open `https://your-botwafix-domain.up.railway.app/qr?token=QR_VIEW_TOKEN`
to display the current WhatsApp QR as a clean image. Keep `QR_VIEW_TOKEN` private and
remove or rotate it after linking the device.

### Troubleshooting

**❌ Port 3001 already in use:**
```bash
# Change port in .env or start with custom port:
WEBHOOK_PORT=3002 node sia-webhook.js
```

**❌ Session expired:**
- Delete `./session` folder
- Restart server
- Scan QR code again

**❌ WhatsApp disconnected:**
- Check internet connection
- Restart webhook server
- Server will auto-reconnect

### Production Deployment

**Using Railway:**
```bash
railway init
railway up
railway domain
```

**Using PM2:**
```bash
npm install -g pm2
pm2 start sia-webhook.js --name sia-whatsapp
pm2 save
pm2 startup
```

### File Structure

```
BOTWAFIX/
├── sia-webhook.js          # Main webhook server
├── services/
│   └── siaIntegration.js  # Integration helper
├── session/               # WhatsApp session (auto-generated)
├── package.json
└── README_SIA.md          # This file
```

### Message Format

**Attendance Notification:**
```
📢 NOTIFIKASI ABSENSI SISWA
━━━━━━━━━━━━━━━━━━━━

Assalamualaikum Bapak/Ibu,

Kami informasikan bahwa:

👤 Nama: [Student Name]
🏫 Kelas: [Class Name]
📚 Mata Pelajaran: [Subject]
📅 Tanggal: [Date]

📌 Status: [Status Text]

📝 Catatan: [Note if any]

━━━━━━━━━━━━━━━━━━━━
Terima kasih atas perhatiannya.

🏫 SIA Akademik Sekolah
```

### Logs

Server logs will show in console:
```
[2025-01-19T10:30:00.000Z] 📬 Webhook: Attendance notification received
[2025-01-19T10:30:01.000Z] ✅ WhatsApp sent to 081234567890
```

### Support

For issues or questions:
- Check Laravel backend logs: `storage/logs/laravel.log`
- Check BOTWAFIX console output
- Review `WHATSAPP_INTEGRATION.md` in backend folder

### Status Codes

| Status | Meaning |
|--------|---------|
| `present` | HADIR dan mengikuti pembelajaran |
| `late` | HADIR TERLAMBAT |
| `sick` | TIDAK HADIR karena SAKIT |
| `permit`/`excused` | TIDAK HADIR karena IZIN |
| `absent` | TIDAK HADIR tanpa keterangan (ALPA) |

---

**Version:** 1.0.0  
**Last Updated:** 2025-01-19  
**Integration:** SIA Akademik Backend
