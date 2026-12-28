/**
 * SIA Akademik WhatsApp Integration
 * Standalone webhook server untuk menerima notifikasi dari Backend
 */

const express = require('express');
const bodyParser = require('body-parser');
const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    fetchLatestBaileysVersion,
} = require('@whiskeysockets/baileys');
const pino = require('pino');
const axios = require('axios');
const qrcode = require('qrcode-terminal');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(bodyParser.json());

const PORT = Number(process.env.PORT || process.env.WEBHOOK_PORT || 3001);
const SESSION_PATH = process.env.SESSION_PATH || './session';
const API_KEY = process.env.BOTWAFIX_API_KEY || '';
const STATUS_WEBHOOK_URL = process.env.SIA_STATUS_WEBHOOK_URL || '';
const QR_VIEW_TOKEN = process.env.QR_VIEW_TOKEN || '';

let sock = null;
let isConnected = false;
let latestQr = null;

function authorize(req, res, next) {
    if (!API_KEY) {
        return res.status(503).json({ success: false, error: 'BOTWAFIX_API_KEY belum dikonfigurasi' });
    }

    if (req.get('x-api-key') !== API_KEY) {
        return res.status(401).json({ success: false, error: 'API key tidak valid' });
    }

    return next();
}

// Log helper
function log(message, data = null) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${message}`);
    if (data) console.log(JSON.stringify(data, null, 2));
}

// Normalize phone number
function normalizePhone(phone) {
    let number = phone.replace(/\D/g, '');
    
    if (number.startsWith('0')) {
        number = '62' + number.substring(1);
    } else if (number.startsWith('8')) {
        number = '62' + number;
    }
    
    return number + '@s.whatsapp.net';
}

// Return the current WhatsApp QR as a real PNG. The separate token prevents
// exposing the BOTWAFIX API key in a browser URL.
app.get('/qr', async (req, res) => {
    const token = req.get('x-qr-token') || req.query.token;
    if (!QR_VIEW_TOKEN || token !== QR_VIEW_TOKEN) {
        return res.status(401).json({ success: false, error: 'QR token tidak valid' });
    }

    if (!latestQr) {
        return res.status(404).json({ success: false, error: 'QR belum tersedia atau WhatsApp sudah terhubung' });
    }

    try {
        const image = await QRCode.toBuffer(latestQr, {
            type: 'png',
            width: 480,
            margin: 2,
            errorCorrectionLevel: 'M',
        });
        res.type('png').send(image);
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Send WhatsApp message
async function sendWhatsApp(phone, message) {
    try {
        if (!sock || !isConnected) {
            throw new Error('WhatsApp not connected');
        }
        
        const jid = normalizePhone(phone);
        await sock.sendMessage(jid, { text: message });
        
        log(`✅ WhatsApp sent to ${phone}`);
        return { success: true, phone: jid };
    } catch (error) {
        log(`❌ Failed to send WhatsApp to ${phone}`, { error: error.message });
        return { success: false, error: error.message };
    }
}

async function reportStatus(data, status, error = null) {
    if (!STATUS_WEBHOOK_URL || !data.attendance_id) return;

    try {
        await axios.post(STATUS_WEBHOOK_URL, {
            attendance_id: data.attendance_id,
            status,
            error,
            provider: 'botwafix',
            timestamp: new Date().toISOString(),
        }, {
            timeout: 10000,
            headers: { 'X-Api-Key': API_KEY },
        });
    } catch (callbackError) {
        log('⚠️ Gagal melaporkan status ke SIA', { error: callbackError.message });
    }
}

// Initialize WhatsApp connection
async function connectWhatsApp() {
    try {
        const { state, saveCreds } = await useMultiFileAuthState(SESSION_PATH);

        // WhatsApp frequently rejects old Web protocol versions. Fetch the
        // current version before opening the socket so QR/login works on a
        // fresh Railway deployment as well as after protocol updates.
        let version;
        try {
            const latest = await fetchLatestBaileysVersion();
            version = latest.version;
            log('Using latest WhatsApp Web version', {
                version,
                isLatest: latest.isLatest,
            });
        } catch (versionError) {
            log('Could not fetch latest WhatsApp Web version; using library default', {
                error: versionError.message,
            });
        }
        
        sock = makeWASocket({
            auth: state,
            printQRInTerminal: false,
            logger: pino({ level: 'silent' }),
            browser: ['SIA Akademik Bot', 'Chrome', '1.0.0'],
            ...(version ? { version } : {}),
        });
        
        sock.ev.on('creds.update', saveCreds);
        
        sock.ev.on('connection.update', (update) => {
            const { connection, lastDisconnect, qr } = update;

            if (qr) {
                latestQr = qr;
                console.log('\n[ QR CODE ] Scan WhatsApp > Perangkat tertaut > Tautkan perangkat\n');
                qrcode.generate(qr, { small: true });
            }
            
            if (connection === 'close') {
                const disconnectError = lastDisconnect?.error;
                const statusCode = disconnectError?.output?.statusCode
                    ?? disconnectError?.statusCode
                    ?? null;
                const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
                log('Connection closed', {
                    shouldReconnect,
                    statusCode,
                    error: disconnectError?.message || 'unknown',
                    data: disconnectError?.data || disconnectError?.output?.payload || null,
                });
                isConnected = false;
                
                if (shouldReconnect) {
                    setTimeout(() => connectWhatsApp(), 5000);
                }
            } else if (connection === 'open') {
                latestQr = null;
                log('✅ WhatsApp connected successfully!');
                isConnected = true;
            }
        });
        
        log('🔄 Initializing WhatsApp connection...');
    } catch (error) {
        log('❌ Failed to connect WhatsApp', { error: error.message });
        setTimeout(() => connectWhatsApp(), 10000);
    }
}

// Build attendance message
function buildAttendanceMessage(data) {
    const { student_name, class_name, subject_name, status, date, note } = data;
    
    let statusText = '';
    switch (status) {
        case 'present':
            statusText = 'HADIR dan mengikuti pembelajaran';
            break;
        case 'sick':
            statusText = 'TIDAK HADIR karena SAKIT';
            break;
        case 'permission':
        case 'permit':
        case 'excused':
            statusText = 'TIDAK HADIR karena IZIN';
            break;
        case 'absent':
            statusText = 'TIDAK HADIR tanpa keterangan (ALPA)';
            break;
        case 'late':
            statusText = 'HADIR TERLAMBAT';
            break;
        default:
            statusText = `Status: ${status}`;
    }
    
    let message = `*📢 NOTIFIKASI ABSENSI SISWA*\n`;
    message += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `Assalamualaikum Bapak/Ibu,\n\n`;
    message += `Kami informasikan bahwa:\n\n`;
    message += `👤 Nama: *${student_name}*\n`;
    message += `🏫 Kelas: *${class_name}*\n`;
    message += `📚 Mata Pelajaran: *${subject_name}*\n`;
    message += `📅 Tanggal: *${date}*\n\n`;
    message += `📌 Status: *${statusText}*\n\n`;
    
    if (note) {
        message += `📝 Catatan: ${note}\n\n`;
    }
    
    message += `━━━━━━━━━━━━━━━━━━━━\n`;
    message += `Terima kasih atas perhatiannya.\n\n`;
    message += `_🏫 SIA Akademik Sekolah_`;
    
    return message;
}

// ===== WEBHOOK ENDPOINTS =====

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'SIA WhatsApp Integration',
        whatsapp_connected: isConnected,
        uptime: process.uptime()
    });
});

app.get('/', (req, res) => res.json({ service: 'BOTWAFIX SIA WhatsApp', status: 'ok' }));

// Attendance notification webhook
app.post('/webhook/attendance', authorize, async (req, res) => {
    log('📬 Webhook: Attendance notification received', req.body);
    
    try {
        const { parent_phone } = req.body;
        
        if (!parent_phone) {
            return res.status(400).json({ 
                success: false, 
                error: 'parent_phone is required' 
            });
        }
        
        if (!isConnected) {
            await reportStatus(req.body, 'failed', 'WhatsApp belum terhubung');
            return res.status(503).json({ 
                success: false, 
                error: 'WhatsApp not connected' 
            });
        }
        
        const message = buildAttendanceMessage(req.body);
        const result = await sendWhatsApp(parent_phone, message);
        
        if (result.success) {
            await reportStatus(req.body, 'sent');
            res.json({ 
                success: true, 
                message: 'WhatsApp sent successfully',
                phone: result.phone
            });
        } else {
            await reportStatus(req.body, 'failed', result.error);
            res.status(500).json({ 
                success: false, 
                error: result.error 
            });
        }
    } catch (error) {
        log('❌ Webhook error', { error: error.message });
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// Change request notification webhook
app.post('/webhook/change-request', authorize, async (req, res) => {
    log('📬 Webhook: Change request notification received', req.body);
    
    try {
        const { 
            teacher_name, 
            teacher_phone,
            student_name, 
            class_name, 
            old_status, 
            new_status, 
            action, 
            admin_name,
            reason
        } = req.body;
        
        if (!teacher_phone) {
            return res.status(400).json({ 
                success: false, 
                error: 'teacher_phone is required' 
            });
        }
        
        if (!isConnected) {
            return res.status(503).json({ 
                success: false, 
                error: 'WhatsApp not connected' 
            });
        }
        
        let message = `*📢 NOTIFIKASI PERUBAHAN ABSENSI*\n`;
        message += `━━━━━━━━━━━━━━━━━━━━\n\n`;
        message += `Kepada Yth. *${teacher_name}*,\n\n`;
        message += `Request perubahan absensi:\n\n`;
        message += `👤 Siswa: *${student_name}*\n`;
        message += `🏫 Kelas: *${class_name}*\n`;
        message += `🔄 Perubahan: ${old_status} → ${new_status}\n\n`;
        
        if (action === 'approved') {
            message += `✅ Status: *DISETUJUI*\n`;
            message += `👤 Oleh: ${admin_name}\n\n`;
        } else {
            message += `❌ Status: *DITOLAK*\n`;
            message += `👤 Oleh: ${admin_name}\n`;
            if (reason) {
                message += `📝 Alasan: ${reason}\n`;
            }
            message += `\n`;
        }
        
        message += `━━━━━━━━━━━━━━━━━━━━\n`;
        message += `_🏫 SIA Akademik Sekolah_`;
        
        const result = await sendWhatsApp(teacher_phone, message);
        
        res.json({ success: result.success });
    } catch (error) {
        log('❌ Change request webhook error', { error: error.message });
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// Test endpoint
app.post('/test/send', authorize, async (req, res) => {
    const { phone, message } = req.body;
    
    if (!phone || !message) {
        return res.status(400).json({ 
            success: false, 
            error: 'phone and message are required' 
        });
    }
    
    const result = await sendWhatsApp(phone, message);
    res.json(result);
});

// Start server
app.listen(PORT, () => {
    console.log('\n' + '='.repeat(60));
    console.log('📱 SIA AKADEMIK - WHATSAPP INTEGRATION SERVICE');
    console.log('='.repeat(60));
    console.log(`🌐 Webhook URL: http://localhost:${PORT}/webhook/attendance`);
    console.log(`💚 Health Check: http://localhost:${PORT}/health`);
    console.log(`🧪 Test Endpoint: http://localhost:${PORT}/test/send`);
    console.log('='.repeat(60) + '\n');
    
    // Connect WhatsApp
    connectWhatsApp();
});

// Graceful shutdown
process.on('SIGINT', () => {
    log('👋 Shutting down gracefully...');
    if (sock) {
        sock.end();
    }
    process.exit(0);
});
