const Discord = require('discord.js');
const db = require('quick.db');

exports.run = (client,message,args) => {
const asd = message.mentions.channels.first() || args.slice(0).join(' ')
if(!asd) return message.channel.send(new Discord.RichEmbed().setColor('GREEN').setDescription('Lütfen bir kanal etiketle!'))

db.set(`uyarılog_${message.guild.id}`, asd.id)
message.channel.send(new Discord.RichEmbed().setColor('GREEN').setDescription(`Başarıyla uyarı log kanalı **${asd}** olarak ayarlandı!`))
}

exports.conf = {
enabled: true,
guildOnly: false,
permLevel: 3,
aliases: []
}

exports.help = {
name: 'uyarı-log',  
category:'Yetkili',  
}