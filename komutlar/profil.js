 const Discord = require('discord.js')
const { createCanvas, loadImage } = require("canvas");
const canvas = createCanvas(600, 600);
const ctx = canvas.getContext("2d");
const request = require('node-superfetch');
const db = require('quick.db')

exports.run = async (client, message, args) => {
  let uye = message.mentions.users.first() || message.author;
  let sunucu = '405086029838811137'
  let hakkinda = db.get(`hakkinda_${uye.id}`)
  let kisabilgi = db.get(`kisabilgi_${uye.id}`)
    let sayı = db.get(`uyarısayı_${uye.id}`);
  const Canvas= require('canvas'),Image = Canvas.Image,Font = Canvas.Font,path = require('path');
  let gkisi = client.users.get(uye.id);
  const background = await Canvas.loadImage('https://cdn.discordapp.com/attachments/667774766781825030/783069551860514846/2_12932.jpg');
  const { body } = await request.get(gkisi.avatarURL || gkisi.defaultAvatarURL);
  const resim =await Canvas.loadImage(body);
  const arkaplan = await Canvas.loadImage("https://cdn.discordapp.com/attachments/667774766781825030/783069551860514846/2_12932.jpg");

  if(!hakkinda) { message.channel.send('tum komikligimi kaybettim kisaca anlatiyorum; kisa bilgi ve hakkndayi belirle. spam kanalina **+ayarla yardım** yazabilirsin bisey olursa') }
  if(hakkinda) {
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
  //ctx.drawImage(felixcode, 685,15 , 250, 250);
  ctx.drawImage(resim, 22,158 , 150, 150);
  ctx.fillStyle = "#fff";
  ctx.font = "25px Direction  ";
  ctx.fillText(`Uyarı Sayısı:${db.fetch(`uyarısayı_${uye.id}`)}`, 25,340,);
  ctx.fillText(`${hakkinda}`, 37,480,);
    ctx.fillText(`${kisabilgi}`, 192,260,);
    ctx.font = "35px Direction";
  ctx.fillText(`${uye.username}#${uye.discriminator}`,185,235,);
  const embed = new Discord.Attachment(canvas.toBuffer(), "img/level.png");
  message.channel.send(embed);
  }
};

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["profik", "profil"],
  permLevel: 0
};

exports.help = {
  name: 'profil',
  description: 'rolinfo | Rol hakkında bilgi verir.',
  usage: 'rolinfo <rolismi>'
};  