const Discord = require('discord.js');
const db = require('quick.db');
const ayarlar = require('../ayarlar.json');
const prefix = ayarlar.prefix;
exports.run = async(client, message, args) => {
  if (!message.member.hasPermission('MANAGE_GUILD')) return message.channel.send(`Bu Komutu Kullanabilmek Için "Sunucuyu Yönet" Yetkisine Sahip Olman Gerekiyor!`)
  if (!args[0]) return message.channel.send(` Küfür Filtresini Ayarlamak Için ${prefix}küfür-engel "aç /kapat" Yazabilirsiniz!`)
  if (args[0] !== 'aç' && args[0] !== 'kapat') return message.channel.send(`Küfür Filtresini Ayarlamak Için ${prefix}küfürengel "aç | kapat" Yazabilirsiniz!`)

    if (args[0] == 'aç') {
    db.set(`kufur_${message.guild.id}`, true)
    let i = await db.fetch(`kufur{message.guild.id}`)
  message.channel.send(`Küfür Filtresi Başarıyla Ayarlandı!`)    
     
  } 
  if (args[0] == 'kapat') {
    let kufur1 = await db.fetch(`kufur_${message.guild.id}`)
    if (!kufur1) return message.channel.send(`Küfür Filtresini Açtığına Emin Misin?`)
    db.delete(`kufur_${message.guild.id}`)
    message.channel.send(`Küfür Filtresi Kapatıldı`)
  }
 
};

exports.conf = {
 enabled: true,
 guildOnly: false,
  aliases: ['küfür-engel'],
 permLevel: 0
};

exports.help = {
 name: 'Küfür-Engel',
 description: 'Reklam-Engel Sistemi',
 usage: 'küfür-engel'
};