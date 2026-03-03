
// Kurangi spam log dari libsignal/Baileys
(function () {
  const origInfo = console.info;
  const origError = console.error;
  console.info = function (...args) {
    const msg = typeof args[0] === 'string' ? args[0] : '';
    if (msg.startsWith('Closing session:') || msg.startsWith('Opening session:')) return;
    origInfo.apply(console, args);
  };
  console.error = function (...args) {
    const msg = (args[0] && typeof args[0] === 'string') ? args[0] : String(args[0] || '');
    if (msg.includes('Failed to decrypt message with any known session') || msg.includes('Session error') || (msg.includes('Bad MAC') && msg.includes('libsignal'))) return;
    origError.apply(console, args);
  };
})();

(function startServer(port) {
  const server = require("http").createServer((_, res) => res.end("Hello Owner."));
  server.on("error", (err) => {
    if (err.code === "EADDRINUSE" && port < 3010) {
      startServer(port + 1);
    }
  });
  server.listen(port, () => {
    if (process.env.PORT != port) console.log("Server keep-alive on port", port);
  });
})(Number(process.env.PORT) || 3000);

require('./setting/config')
require('./setting/mechaine')

// Event listener proses cukup sekali (jangan di dalam startEza agar tidak numpuk saat reconnect)
process.setMaxListeners(20);
const unhandledRejections = new Map();
process.on("unhandledRejection", (reason, promise) => {
  unhandledRejections.set(promise, reason);
  console.log("Unhandled Rejection:", String(reason).slice(0, 100));
});
process.on("rejectionHandled", (promise) => { unhandledRejections.delete(promise); });
process.on("uncaughtException", (err) => { console.log("Caught exception:", err?.message); });

const qrcode = require("qrcode-terminal");
const {
  default: EzaConnect,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  downloadContentFromMessage,
  makeInMemoryStore,
  jidDecode,
  proto,
  getContentType,
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const { Boom } = require("@hapi/boom");
const fs = require("fs");
const axios = require("axios");
const chalk = require("chalk");
const figlet = require("figlet");
const _ = require("lodash");
const PhoneNumber = require("awesome-phonenumber");
const path = require("path");
const FileType = require("file-type");
const ff = require("fluent-ffmpeg");
const webp = require("node-webpmux");
const { tmpdir } = require("os");
const Crypto = require("crypto");

const set_welcome_db = JSON.parse(fs.readFileSync('./src/set_welcome.json'));
const set_left_db = JSON.parse(fs.readFileSync('./src/set_left.json'));
let set_open = JSON.parse(fs.readFileSync('./src/set_open.json'));
let set_close = JSON.parse(fs.readFileSync('./src/set_close.json'));
let antilink = JSON.parse(fs.readFileSync('./src/antilink.json'));
let antiwame = JSON.parse(fs.readFileSync('./src/antiwame.json'));
let antilink2 = JSON.parse(fs.readFileSync('./src/antilink2.json'));
let antiwame2 = JSON.parse(fs.readFileSync('./src/antiwame2.json'));
let simisimi = JSON.parse(fs.readFileSync('./src/simisimi.json'));
let _welcome = JSON.parse(fs.readFileSync('./src/welcome.json'));
let _left = JSON.parse(fs.readFileSync('./src/left.json'));
const {
  smsg,
  fetchJson,
  getBuffer,
  getGroupAdmins,
  TelegraPh,
  msToDate,
  isUrl,
  hitungmundur,
  checkBandwidth,
  runtime
} = require('./lib/simple')
const { 
  exp,
stalk,
receipt,
receipt2,
notify,
downloadFile
} = require('./lib/validasi')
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
} = require("./lib/store")
const store = { bind: () => {}, contacts: {} };

const color = (text, color) => {
  return !color ? chalk.green(text) : chalk.keyword(color)(text);
};

global.api = (name, path = "/", query = {}, apikeyqueryname) =>
  (name in global.APIs ? global.APIs[name] : name) +
  path +
  (query || apikeyqueryname
    ? "?" +
    new URLSearchParams(
      Object.entries({
        ...query,
        ...(apikeyqueryname
          ? {
            [apikeyqueryname]:
              global.APIKeys[
              name in global.APIs ? global.APIs[name] : name
              ],
          }
          : {}),
      })
    )
    : "");


async function startEza() {
  const session = global.session || "session";
  const sessionPath = `./${session}`;
  const { state, saveCreds } = await useMultiFileAuthState(sessionPath);
  const pinnedVersion = [2, 3000, 1027934701];
  let version = pinnedVersion;
  try {
    const fetched = await fetchLatestBaileysVersion();
    version = fetched.version;
    console.log(`using WA v${version.join(".")} (latest)`);
  } catch (e) {
    console.log(`using WA v${version.join(".")} (pinned, fetch gagal)`);
  }
  if (process.env.WA_VERSION_PIN) {
    const pin = process.env.WA_VERSION_PIN.split(".").map(Number);
    if (pin.length === 3) version = pin;
    console.log(`using WA v${version.join(".")} (dari env)`);
  }
  var _0x14d944=_0x1670;function _0x1670(_0x384676,_0x35592d){var _0x340ac9=_0x340a();return _0x1670=function(_0x167076,_0x49236c){_0x167076=_0x167076-0x12e;var _0x5214ed=_0x340ac9[_0x167076];return _0x5214ed;},_0x1670(_0x384676,_0x35592d);}function _0x340a(){var _0x2de059=[`${packname}`,'cyan','12sRXPGp','5769088KnStac','1606500eYcmke','106156aJzovF','default','978904zDPCvp','4499523VCebrk','347965lhRVLF','log','5sQXkpL','1022562eBKkSd','Standard'];_0x340a=function(){return _0x2de059;};return _0x340a();}(function(_0x163250,_0x13f3ad){var _0x575c8b=_0x1670,_0x2fb793=_0x163250();while(!![]){try{var _0x47c89d=parseInt(_0x575c8b(0x13a))/0x1*(parseInt(_0x575c8b(0x134))/0x2)+parseInt(_0x575c8b(0x131))/0x3*(-parseInt(_0x575c8b(0x136))/0x4)+-parseInt(_0x575c8b(0x138))/0x5+-parseInt(_0x575c8b(0x13b))/0x6+parseInt(_0x575c8b(0x133))/0x7+parseInt(_0x575c8b(0x132))/0x8+parseInt(_0x575c8b(0x137))/0x9;if(_0x47c89d===_0x13f3ad)break;else _0x2fb793['push'](_0x2fb793['shift']());}catch(_0x1e0261){_0x2fb793['push'](_0x2fb793['shift']());}}}(_0x340a,0x79599),console[_0x14d944(0x139)](color(figlet['textSync'](_0x14d944(0x12f),{'font':_0x14d944(0x12e),'horizontalLayout':_0x14d944(0x135),'vertivalLayout':'default','whitespaceBreak':![]}),_0x14d944(0x130))));

  async function videoToWebp(media) {
    const tmpFileOut = path.join(
      tmpdir(),
      `${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
    );
    const tmpFileIn = path.join(
      tmpdir(),
      `${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.mp4`
    );

    fs.writeFileSync(tmpFileIn, media);

    await new Promise((resolve, reject) => {
      ff(tmpFileIn)
        .on("error", reject)
        .on("end", () => resolve(true))
        .addOutputOptions([
          "-vcodec",
          "libwebp",
          "-vf",
          "scale=min(320,iw):min(320,ih):force_original_aspect_ratio=decrease,fps=15, pad=320:320:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse",
          "-loop",
          "0",
          "-ss",
          "00:00:00",
          "-t",
          "00:00:05",
          "-preset",
          "default",
          "-an",
          "-vsync",
          "0",
        ])
        .toFormat("webp")
        .save(tmpFileOut);
    });

    const buff = fs.readFileSync(tmpFileOut);
    fs.unlinkSync(tmpFileOut);
    fs.unlinkSync(tmpFileIn);
    return buff;
  }

  async function imageToWebp(media) {
    const tmpFileOut = path.join(
      tmpdir(),
      `${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
    );
    const tmpFileIn = path.join(
      tmpdir(),
      `${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.jpg`
    );

    fs.writeFileSync(tmpFileIn, media);

    await new Promise((resolve, reject) => {
      ff(tmpFileIn)
        .on("error", reject)
        .on("end", () => resolve(true))
        .addOutputOptions([
          "-vcodec",
          "libwebp",
          "-vf",
          "scale=min(320,iw):min(320,ih):force_original_aspect_ratio=decrease,fps=15, pad=320:320:-1:-1:color=white@0.0, split [a][b]; [a] palettegen=reserve_transparent=on:transparency_color=ffffff [p]; [b][p] paletteuse",
        ])
        .toFormat("webp")
        .save(tmpFileOut);
    });

    const buff = fs.readFileSync(tmpFileOut);
    fs.unlinkSync(tmpFileOut);
    fs.unlinkSync(tmpFileIn);
    return buff;
  }

  async function writeExifVid(media, metadata) {
    let wMedia = await videoToWebp(media);
    const tmpFileIn = path.join(
      tmpdir(),
      `${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
    );
    const tmpFileOut = path.join(
      tmpdir(),
      `${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
    );
    fs.writeFileSync(tmpFileIn, wMedia);

    if (metadata.packname || metadata.author) {
      const img = new webp.Image();
      const json = {
        "sticker-pack-id": `vler`,
        "sticker-pack-name": metadata.packname,
        "sticker-pack-publisher": metadata.author,
        emojis: metadata.categories ? metadata.categories : [""],
      };
      const exifAttr = Buffer.from([
        0x49, 0x49, 0x2a, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57,
        0x07, 0x00, 0x00, 0x00, 0x00, 0x00, 0x16, 0x00, 0x00, 0x00,
      ]);
      const jsonBuff = Buffer.from(JSON.stringify(json), "utf-8");
      const exif = Buffer.concat([exifAttr, jsonBuff]);
      exif.writeUIntLE(jsonBuff.length, 14, 4);
      await img.load(tmpFileIn);
      fs.unlinkSync(tmpFileIn);
      img.exif = exif;
      await img.save(tmpFileOut);
      return tmpFileOut;
    }
  }

  async function writeExifImg(media, metadata) {
    let wMedia = await imageToWebp(media);
    const tmpFileIn = path.join(
      tmpdir(),
      `${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
    );
    const tmpFileOut = path.join(
      tmpdir(),
      `${Crypto.randomBytes(6).readUIntLE(0, 6).toString(36)}.webp`
    );
    fs.writeFileSync(tmpFileIn, wMedia);

    if (metadata.packname || metadata.author) {
      const img = new webp.Image();
      const json = {
        "sticker-pack-id": `-`,
        "sticker-pack-name": metadata.packname,
        "sticker-pack-publisher": metadata.author,
        emojis: metadata.categories ? metadata.categories : [""],
      };
      const exifAttr = Buffer.from([
        0x49, 0x49, 0x2a, 0x00, 0x08, 0x00, 0x00, 0x00, 0x01, 0x00, 0x41, 0x57,
        0x07, 0x00, 0x00, 0x00, 0x00, 0x00, 0x16, 0x00, 0x00, 0x00,
      ]);
      const jsonBuff = Buffer.from(JSON.stringify(json), "utf-8");
      const exif = Buffer.concat([exifAttr, jsonBuff]);
      exif.writeUIntLE(jsonBuff.length, 14, 4);
      await img.load(tmpFileIn);
      fs.unlinkSync(tmpFileIn);
      img.exif = exif;
      await img.save(tmpFileOut);
      return tmpFileOut;
    }
  }

  const dica = EzaConnect({
    version,
    logger: pino({ level: "silent" }),
    printQRInTerminal: false,
    syncFullHistory: false,
    browser: ["Ubuntu", "Chrome", "120.0.0"],
    patchMessageBeforeSending: (message) => {
      const requiresPatch = !!(
        message.buttonsMessage
        || message.templateMessage
        || message.listMessage
        );
        if (requiresPatch) {
          message = {
            viewOnceMessage: {
              message: {
                messageContextInfo: {
                  deviceListMetadataVersion: 2,
                  deviceListMetadata: {},
                },
                ...message,
              },
            },
          };
        }
        return message;
      },
      auth: state,
    });
    store.bind(dica.ev);

  dica.ev.on("messages.upsert", async (chatUpdate) => {
    //console.log(JSON.stringify(chatUpdate, undefined, 2))
    try {
      mek = chatUpdate.messages[0];
      if (!mek.message) return;
      mek.message =
        Object.keys(mek.message)[0] === "ephemeralMessage"
          ? mek.message.ephemeralMessage.message
          : mek.message;
      if (mek.key && mek.key.remoteJid === "status@broadcast") return;
      if (!dica.public && !mek.key.fromMe && chatUpdate.type === "notify")
        return;
      if (mek.key.id.startsWith("BAE5") && mek.key.id.length === 16) return;
      m = smsg(dica, mek, store);
      require("./setting/mechaine")(dica, m, chatUpdate, store, set_welcome_db, set_left_db, set_open, set_close, antilink, antiwame, antilink2, antiwame2, simisimi, _welcome, _left);
    } catch (err) {
      console.log(err);
    }
  });

  dica.ev.on("group-participants.update", async (anu) => {
    //console.log(anu);
    try {
      const isWelcome = _welcome.includes(anu.id)
      const isLeft = _left.includes(anu.id)
      let metadata = await dica.groupMetadata(anu.id);
      let participants = anu.participants;
      const groupName = metadata.subject
      const groupDesc = metadata.desc
      for (let num of participants) {
        // Get Profile Picture User
        try {
          ppuser = await dica.profilePictureUrl(num, "image");
        } catch {
          ppuser = "https://telegra.ph/file/7874b570e73dc880a65e0.jpg";
        }

        // Get Profile Picture Group
        try {
          ppgroup = await dica.profilePictureUrl(anu.id, "image");
        } catch {
          ppgroup = "https://telegra.ph/file/7874b570e73dc880a65e0.jpg";
        }

        if (anu.action == "add" && isWelcome) {

          if (isSetWelcome(anu.id, set_welcome_db)) {
            var get_teks_welcome = await getTextSetWelcome(anu.id, set_welcome_db)
            var replace_pesan = (get_teks_welcome.replace(/@user/gi, `@${num.split('@')[0]}`))
            var full_pesan = (replace_pesan.replace(/@group/gi, groupName).replace(/@desc/gi, groupDesc))
          dica.sendMessage(anu.id, {
            image: { url: ppuser },
            mentions: [num],
            caption: full_pesan
          });
        }
        else {
          dica.sendMessage(anu.id, {
            image: { url: ppuser },
            mentions: [num],
            caption: `Halo @${num.split("@")[0]}, Welcome To ${metadata.subject}`,
          });
        }
        } else if (anu.action == "remove" && isLeft) {
          if (isSetLeft(anu.id, set_left_db)) {
            var get_teks_left = await getTextSetLeft(anu.id, set_left_db)
            var replace_pesan = (get_teks_left.replace(/@user/gi, `@${num.split('@')[0]}`))
            var full_pesan = (replace_pesan.replace(/@group/gi, groupName).replace(/@desc/gi, groupDesc))
            dica.sendMessage(anu.id, {
              image: { url: ppuser },
              mentions: [num],
              caption: full_pesan,
            });
          }
          else {
          dica.sendMessage(anu.id, {
            image: { url: ppuser },
            mentions: [num],
            caption: `Sayonara @${num.split("@")[0]}, doa terbaik untukmu kawan`,
          });
        }
        /*} else if (anu.action == "promote") {
          dica.sendMessage(anu.id, {
            image: { url: ppuser },
            mentions: [num],
            caption: `@${num.split("@")[0]} telah menjadi Admin di ${metadata.subject}`,
          });
        } else if (anu.action == "demote") {
          dica.sendMessage(anu.id, {
            image: { url: ppuser },
            mentions: [num],
            caption: `@${num.split("@")[0]} Demote From ${metadata.subject}`,
          }); */
        }
      }
    } catch (err) {
      console.log(err);
    }

  });

  // Setting
  dica.decodeJid = (jid) => {
    if (!jid) return jid;
    if (/:\d+@/gi.test(jid)) {
      let decode = jidDecode(jid) || {};
      return (
        (decode.user && decode.server && decode.user + "@" + decode.server) ||
        jid
      );
    } else return jid;
  };

  dica.ev.on("contacts.update", (update) => {
    for (let contact of update) {
      let id = dica.decodeJid(contact.id);
      if (store && store.contacts)
        store.contacts[id] = { id, name: contact.notify };
    }
  });

  dica.getName = (jid, withoutContact = false) => {
    id = dica.decodeJid(jid);
    withoutContact = dica.withoutContact || withoutContact;
    let v;
    if (id.endsWith("@g.us"))
      return new Promise(async (resolve) => {
        v = store.contacts[id] || {};
        if (!(v.name || v.subject)) v = dica.groupMetadata(id) || {};
        resolve(
          v.name ||
          v.subject ||
          PhoneNumber("+" + id.replace("@s.whatsapp.net", "")).getNumber(
            "international"
          )
        );
      });
    else
      v =
        id === "0@s.whatsapp.net"
          ? {
            id,
            name: "WhatsApp",
          }
          : id === dica.decodeJid(dica.user.id)
            ? dica.user
            : store.contacts[id] || {};
    return (
      (withoutContact ? "" : v.name) ||
      v.subject ||
      v.verifiedName ||
      PhoneNumber("+" + jid.replace("@s.whatsapp.net", "")).getNumber(
        "international"
      )
    );
  };

  dica.setStatus = (status) => {
    dica.query({
      tag: "iq",
      attrs: {
        to: "@s.whatsapp.net",
        type: "set",
        xmlns: "status",
      },
      content: [
        {
          tag: "status",
          attrs: {},
          content: Buffer.from(status, "utf-8"),
        },
      ],
    });
    return status;
  };

  dica.sendContact = async (jid, kon, quoted = "", opts = {}) => {
    let list = [];
    for (let i of kon) {
      list.push({
        displayName: await dica.getName(i + "@s.whatsapp.net"),
        vcard: `BEGIN:VCARD\nVERSION:3.0\nN:${await dica.getName(
          i + "@s.whatsapp.net"
        )}\nFN:${await dica.getName(
          i + "@s.whatsapp.net"
        )}\nitem1.TEL;waid=${i}:${i}\nitem1.X-ABLabel:Ponsel\nitem2.EMAIL;type=INTERNET:-\nitem2.X-ABLabel:Email\nitem3.URL:-\nitem3.X-ABLabel:Instagram\nitem4.ADR:;;Indonesia;;;;\nitem4.X-ABLabel:Region\nEND:VCARD`,
      });
    }
    dica.sendMessage(
      jid,
      {
        contacts: { displayName: `${list.length} Kontak`, contacts: list },
        ...opts,
      },
      { quoted }
    );
  };

  dica.public = true;

  dica.serializeM = (m) => smsg(dica, m, store);
  dica.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect, qr } = update;
    if (qr) {
      console.log(color("\n[ QR CODE ] Scan dengan WhatsApp > Linked Devices > Link a device\n", "cyan"));
      qrcode.generate(qr, { small: true });
    }
    if (connection === "close") {
      const reason = new Boom(lastDisconnect?.error)?.output?.statusCode;
      const shouldReconnect = reason !== DisconnectReason.loggedOut &&
        reason !== DisconnectReason.connectionReplaced &&
        reason !== DisconnectReason.badSession;
      if (reason === DisconnectReason.badSession) {
        console.log(color("Bad Session. Hapus folder session lalu scan QR lagi.", "red"));
        process.exit(1);
      } else if (reason === DisconnectReason.connectionReplaced) {
        console.log(color("Session dipakai di perangkat lain. Tutup session lain dulu.", "red"));
        process.exit(1);
      } else if (reason === DisconnectReason.loggedOut) {
        console.log(color(`Logged out. Hapus folder "${session}" lalu scan QR lagi.`, "red"));
        process.exit(1);
      } else if (reason === 405) {
        console.log(color("Kode 405: Koneksi ditolak WhatsApp.", "red"));
        console.log(color("Agar QR muncul: hapus folder session lalu jalankan lagi.", "yellow"));
        console.log(color("  Windows: hapus folder session di BOTWAFIX", "yellow"));
        console.log(color("  Termux: rm -rf session", "yellow"));
        console.log(color("Lalu: npm start", "yellow"));
        process.exit(1);
      } else if (shouldReconnect) {
        console.log(color("Terputus. Reconnect dalam 5 detik...", "yellow"));
        setTimeout(() => startEza(), 5000);
      } else {
        console.log(color(`Disconnect: ${reason}. Reconnect dalam 10 detik...`, "yellow"));
        setTimeout(() => startEza(), 10000);
      }
    } else if (connection === "open" || update.receivedPendingNotifications === true) {
      console.log(color("Connected: " + JSON.stringify(dica.user, null, 2), "green"));
      try {
        await dica.sendMessage(`${global.ownerr}@s.whatsapp.net`, { text: `Bot Sudah Aktif🌹` });
      } catch (e) {
        console.log("Kirim notifikasi owner gagal:", e?.message);
      }
    }
  });

  dica.ev.on("creds.update", saveCreds);

  dica.downloadMediaMessage = async (message) => {
    let mime = (message.msg || message).mimetype || "";
    let messageType = message.mtype
      ? message.mtype.replace(/Message/gi, "")
      : mime.split("/")[0];
    const stream = await downloadContentFromMessage(message, messageType);
    let buffer = Buffer.from([]);
    for await (const chunk of stream) {
      buffer = Buffer.concat([buffer, chunk]);
    }

    /**
     *
     * @param {*} jid
     * @param {*} path
     * @param {*} quoted
     * @param {*} options
     * @returns
     */
    dica.sendImageAsSticker = async (jid, path, quoted, options = {}) => {
      let buff = Buffer.isBuffer(path)
        ? path
        : /^data:.*?\/.*?;base64,/i.test(path)
          ? Buffer.from(path.split`,`[1], "base64")
          : /^https?:\/\//.test(path)
            ? await await getBuffer(path)
            : fs.existsSync(path)
              ? fs.readFileSync(path)
              : Buffer.alloc(0);
      let buffer;
      if (options && (options.packname || options.author)) {
        buffer = await writeExifImg(buff, options);
      } else {
        buffer = await imageToWebp(buff);
      }

      await dica.sendMessage(
        jid,
        { sticker: { url: buffer }, ...options },
        { quoted }
      );
      return buffer;
    };

    /**
     *
     * @param {*} jid
     * @param {*} path
     * @param {*} quoted
     * @param {*} options
     * @returns
     */
    dica.sendVideoAsSticker = async (jid, path, quoted, options = {}) => {
      let buff = Buffer.isBuffer(path)
        ? path
        : /^data:.*?\/.*?;base64,/i.test(path)
          ? Buffer.from(path.split`,`[1], "base64")
          : /^https?:\/\//.test(path)
            ? await await getBuffer(path)
            : fs.existsSync(path)
              ? fs.readFileSync(path)
              : Buffer.alloc(0);
      let buffer;
      if (options && (options.packname || options.author)) {
        buffer = await writeExifVid(buff, options);
      } else {
        buffer = await videoToWebp(buff);
      }

      await dica.sendMessage(
        jid,
        { sticker: { url: buffer }, ...options },
        { quoted }
      );
      return buffer;
    };

    return buffer;
  };

  /**
   *
   * @param {*} message
   * @param {*} filename
   * @param {*} attachExtension
   * @returns
   */
  dica.downloadAndSaveMediaMessage = async (
    message,
    filename,
    attachExtension = true
  ) => {
    let quoted = message.msg ? message.msg : message;
    let mime = (message.msg || message).mimetype || "";
    let messageType = message.mtype
      ? message.mtype.replace(/Message/gi, "")
      : mime.split("/")[0];
    const stream = await downloadContentFromMessage(quoted, messageType);
    let buffer = Buffer.from([]);
    for await (const chunk of stream) {
      buffer = Buffer.concat([buffer, chunk]);
    }
    let type = await FileType.fromBuffer(buffer);
    trueFileName = attachExtension ? filename + "." + type.ext : filename;
    // save to file
    await fs.writeFileSync(trueFileName, buffer);
    return trueFileName;
  };

  /**
   *
   * @param {*} jid
   * @param {*} url
   * @param {*} caption
   * @param {*} quoted
   * @param {*} options
   */
  dica.sendFileUrl = async (jid, url, caption, quoted, options = {}) => {
    let mime = "";
    let res = await axios.head(url);
    mime = res.headers["content-type"];
    if (mime.split("/")[1] === "gif") {
      return dica.sendMessage(
        jid,
        {
          video: await getBuffer(url),
          caption: caption,
          gifPlayback: true,
          ...options,
        },
        { quoted: quoted, ...options }
      );
    }
    let type = mime.split("/")[0] + "Message";
    if (mime === "application/pdf") {
      return dica.sendMessage(
        jid,
        {
          document: await getBuffer(url),
          mimetype: "application/pdf",
          caption: caption,
          ...options,
        },
        { quoted: quoted, ...options }
      );
    }
    if (mime.split("/")[0] === "image") {
      return dica.sendMessage(
        jid,
        { image: await getBuffer(url), caption: caption, ...options },
        { quoted: quoted, ...options }
      );
    }
    if (mime.split("/")[0] === "video") {
      return dica.sendMessage(
        jid,
        {
          video: await getBuffer(url),
          caption: caption,
          mimetype: "video/mp4",
          ...options,
        },
        { quoted: quoted, ...options }
      );
    }
    if (mime.split("/")[0] === "audio") {
      return dica.sendMessage(
        jid,
        {
          audio: await getBuffer(url),
          caption: caption,
          mimetype: "audio/mpeg",
          ...options,
        },
        { quoted: quoted, ...options }
      );
    }
  };
dica.sendPoll = (jid, name = '', values = [], selectableCount = 1) => { return dica.sendMessage(jid, { poll: { name, values, selectableCount }}) }

  /**
   *
   * @param {*} jid
   * @param {*} buttons
   * @param {*} caption
   * @param {*} footer
   * @param {*} quoted
   * @param {*} options
   */
  dica.sendButtonText = (
    jid,
    buttons = [],
    text,
    footer,
    quoted = "",
    options = {}
  ) => {
    let buttonMessage = {
      text,
      footer,
      buttons,
      headerType: 2,
      ...options,
    };
    dica.sendMessage(jid, buttonMessage, { quoted, ...options });
  };

  const getBuffer = async (url, options) => {
    try {
      options ? options : {};
      const res = await axios({
        method: "get",
        url,
        headers: {
          DNT: 1,
          "Upgrade-Insecure-Request": 1,
        },
        ...options,
        responseType: "arraybuffer",
      });
      return res.data;
    } catch (err) {
      return err;
    }
  };

  dica.sendImage = async (jid, path, caption = "", quoted = "", options) => {
    let buffer = Buffer.isBuffer(path)
      ? path
      : /^data:.*?\/.*?;base64,/i.test(path)
        ? Buffer.from(path.split`,`[1], "base64")
        : /^https?:\/\//.test(path)
          ? await await getBuffer(path)
          : fs.existsSync(path)
            ? fs.readFileSync(path)
            : Buffer.alloc(0);
    return await dica.sendMessage(
      jid,
      { image: buffer, caption: caption, ...options },
      { quoted }
    );
  };

  dica.sendText = (jid, text, quoted = "", options) =>
    dica.sendMessage(jid, { text: text, ...options }, { quoted });

  dica.cMod = (
    jid,
    copy,
    text = "",
    sender = dica.user.id,
    options = {}
  ) => {
    //let copy = message.toJSON()
    let mtype = Object.keys(copy.message)[0];
    let isEphemeral = mtype === "ephemeralMessage";
    if (isEphemeral) {
      mtype = Object.keys(copy.message.ephemeralMessage.message)[0];
    }
    let msg = isEphemeral
      ? copy.message.ephemeralMessage.message
      : copy.message;
    let content = msg[mtype];
    if (typeof content === "string") msg[mtype] = text || content;
    else if (content.caption) content.caption = text || content.caption;
    else if (content.text) content.text = text || content.text;
    if (typeof content !== "string")
      msg[mtype] = {
        ...content,
        ...options,
      };
    if (copy.key.participant)
      sender = copy.key.participant = sender || copy.key.participant;
    else if (copy.key.participant)
      sender = copy.key.participant = sender || copy.key.participant;
    if (copy.key.remoteJid.includes("@s.whatsapp.net"))
      sender = sender || copy.key.remoteJid;
    else if (copy.key.remoteJid.includes("@broadcast"))
      sender = sender || copy.key.remoteJid;
    copy.key.remoteJid = jid;
    copy.key.fromMe = sender === dica.user.id;

    return proto.WebMessageInfo.fromObject(copy);
  };

  return dica;
}

startEza();

let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log(chalk.redBright(`Update ${__filename}`));
  delete require.cache[file];
  require(file);
});
