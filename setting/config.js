
const fs = require("fs");
const chalk = require("chalk");
const moment = require('moment-timezone');




//━━━━━━━━━━━━━━━[ NOMOR ]━━━━━━━━━━━━━━━━━//
// • OWNER / PEMILIK BOT = 085156825080 atau 6285156825080 (yang mengontrol bot, fitur addsewa/delsewa/dll)
// • BOT = 601139752918 (nomor yang dipakai scan QR = akun yang jadi bot; otomatis dari session, tidak perlu diisi di sini)

global.ownerr = "6285156825080"; // Nomor owner: dapat notifikasi (bot aktif, dll). Format 62xxx
global.owner = ["6285156825080", "085156825080"]; // Daftar nomor owner (62 atau 08 sama-sama dideteksi)
global.packname = "GendutDevs";  // Nama tampilan bot
global.author = "Gendutdevs";    // Nama owner
global.versionscript = "5.4.0";
global.session = "session";

// Website Api
global.APIs = {
  zenz: "https://api.zahwazein.xyz",
  lol: "https://api.lolhuman.xyz",
};

// Apikey Website Api
global.APIKeys = {
  "https://api.zahwazein.xyz": "zenzkey_6c68a82640", 
  "https://api.lolhuman.xyz": "f0b105c1634b810b34523af0",
};
// Zenzkey & Lolkey
global.zenzkey = "zenzkey_6c68a82640";
global.lolkey = "digezzz";
global.domain = "https://digez.haipengkystore.com";
global.ptla = "kosong"
global.ptlc = "kosong"

global.limite = {
	limitCount: 10,
    prem: 'Unlimited',
    user: 1,
	}
global.mess = {
  error: "Error",
  wait: "Loading...",
  owner: "Fitur Khusus BOSS GENDUT",
  waitdata: "Melihat Data Terkini...",
  admin: "Fitur Khusus Admin Group!",
  group: "Fitur Digunakan Hanya Untuk Group!",
  private: 'Fitur Digunakan Hanya Untuk Private Chat!',
  botAdmin: "Bot Harus Menjadi Admin Terlebih Dahulu!",
  rules: "GendutDev",
  sewa: `Jika kamu ingin Sewa BOT chat admin wa.me/6285156825080`
};

global.tanggalserver = `${moment().tz("Asia/Jakarta").format("ll")}`;
global.waktuserver = `${moment.tz('Asia/Jakarta').format('HH:mm:ss')}`; 

let http = require('http')
            http.get({'host': 'api.ipify.org', 'port': 80, 'path': '/'}, function(resp) {
            resp.on('data', function(ip) {
                (global.ipserver = ip);
            })
          })

let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log(chalk.redBright(`Update ${__filename}`));
  delete require.cache[file];
  require(file);
});
