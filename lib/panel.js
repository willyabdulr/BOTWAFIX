require('../setting/config')
const fs = require('fs');
const fetch = require('node-fetch');
const moment = require('moment-timezone');
const tanggal = moment().tz("Asia/Jakarta").format("ll")
const today = new Date();
    today.setDate(today.getDate() + 30); 
    const tanggall = today.toLocaleDateString("ID", { timeZone: "Asia/Jakarta" });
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

const suspendServer = async (usr) => {
  try {
    const response = await fetch(global.domain+"/api/application/servers/"+ usr +"/suspend", {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": "Bearer " + ptla
      }
    });

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
};

const sendNotification = (dica, mentions, panel, type, filename) => {
    setInterval(() => {
        let position = null;
        Object.keys(panel).forEach((i) => {
            if (Date.now() >= panel[i][type] && panel[i][type] !== "EXPIRED") {
                position = i;
            }
        });
        if (position !== null) {
            let ttks = '';
            if (type === 'suspen') {
                ttks = `*Halo* @${panel[position].id.split('@')[0]},
            
Terima kasih telah memilih VirtualDimension. Kami informasikan bahwa *Server Panel ${panel[position].user}* dalam status *Suspended*.

Silakan menghubungi kami untuk mengaktifkan kembali layanan tersebut melalui wa.me/+6281238996370

Salam,
Tim VirtualDimension`;
suspendServer(panel[position].pid)
            } else if (type === 'invoice') {
                ttks = `Salam @${panel[position].id.split('@')[0]},
            
Proforma Invoice ${panel[position].pid} telah dicetak pada tanggal ${tanggal}

Proforma Invoice: *${panel[position].pid}*
Nilai Invoice: *Rp${toRupiah(panel[position].price)}*
Tanggal Jatuh Tempo: *${panel[position].created}* 

*Rincian Invoice*
User: ${panel[position].user}
Memory: ${panel[position].memory}Mib
CPU ${panel[position].cpu}%
(${panel[position].created} - ${tanggall}) Rp${toRupiah(panel[position].price)}`;
            } else if (type === 'expired') {
                ttks = `Salam @${panel[position].id.split('@')[0]},
            
Diinformasikan bahwa proforma invoice anda ${panel[position].pid} yang dicetak pada tanggal ${panel[position].update} TELAH LEWAT tanggal jatuh tempo.

Nomor Proforma Invoice: *${panel[position].pid}*
Nilai Invoice: *Rp${toRupiah(panel[position].price)}*
Jatuh Tempo: *${panel[position].created}*

*Rincian Invoice*
User: ${panel[position].user}
Memory: ${panel[position].memory}Mib
CPU ${panel[position].cpu}%
(${panel[position].created} - ${tanggall}) Rp${toRupiah(panel[position].price)}

Pembayaran bisa dilakukan via transfer. Chat admin ke: +6281238996370 qris/rekening bank/e-walet`;
            }
            
            dica.sendMessage('120363050250453015@g.us', { text: `${ttks}`, mentions: [panel[position].id] })
            dica.sendMessage(panel[position].id, { text: `${ttks}`, mentions: [panel[position].id] })
                .then(res => {
                    panel[position][type] = "EXPIRED";
                    fs.writeFileSync(filename, JSON.stringify(panel, null, 2));
                });
        }
    }, 7000);
};

module.exports = { 
              sendNotification,
              suspendServer,
                };
