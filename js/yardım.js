const Discord = require('discord.js');
const ayarlar = require('../ayarlar.json');

let botid = ('585391807072960523') //bu yere botun id'sini yapıştırın.
//eğer botunuz dbl(discord bot list) de yoksa Bota Oy Ver (Vote) olmucaktır.

exports.run = (client, message, args) => {
    const embed = new Discord.RichEmbed()
        .setAuthor(`${client.user.username} - spajki#6578`)
        .setColor('0x36393E')
        .setTitle(`Güncel Komut Listesi`)
        .setDescription(`:gem:**Ekonomi Komutları**:gem: \n *günlük*, *banka*, *şifre*, *şifre-al*, *şirket*, *şirket-ayarlar*, *kredi* \n :tada:**Eğlence Komutları**:tada: \n *1vs1*, *atatürk*, *ascii*, *sifre*, *balıktut*, *herkesebenden  çay*, *havadurumu*, *sorucevap* \n :tools:**Moderasyon Komutları**:tools:  \n *sunucu-panel*, *otobotsiliciaç*, *self-koruma*, *davet-sıralama*, *prefix-ayarla*, *sayaç*, *otorol*, *sunucu-kur*, *temizle*, *özelkomutekle*, *özelkomutliste*, *özelkomutsil*, *idban*, *oylama* \n :floppy_disk:**Diğer Komutlar**:floppy_disk: \n *sunucubilgi*, *istatistik*, *davet*, *bugbildir*, *ping*, *sunucuresmi*, *şifre-söyle*  `)      
.setThumbnail(client.user.avatarURL)
        .addField(`» Linkler`, `[Bot Davet Linki](https://discordapp.com/oauth2/authorize?client_id=661857587951829003&scope=bot&permissions=805314622) **|** [Destek Sunucusu](https://discord.gg/pmga3Df) `)//websiteniz yoksa  **|** [Web Sitesi]() yeri silebilirsiniz
        .setFooter(`${message.author.username} Tarafından İstendi.`, message.author.avatarURL)
    return message.channel.sendEmbed(embed);
  
  
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ['yardım'],
  permLevel: 0,
};

exports.help = {
  name: 'yardım',
  description: '',
  usage: ''
};