const Discord = require('discord.js');
const db = require('quick.db');

exports.run = async(client,message,args) => {
  var rol = await db.fetch(`uyarıyetkilirol_${message.guild.id}`, rol)
let rol2 = message.guild.roles.find('id', rol)
 
let kisi = message.guild.member(message.mentions.users.first() || message.author.id)
  if(!kisi) return message.channel.send(new Discord.RichEmbed().setColor('BLACK').setDescription(`**:warning: Lütfen bir kullanıcı etiketleyiniz!**`))
let sayı = db.get(`uyarısayı_${kisi.id}`);
if(sayı) return message.channel.send(`**${sayı}** uyarın var. \n Son uyarı sebebi: ${db.fetch(`sebep.${kisi.id}`)}`)
  if(!sayı) return message.channel.send(`<@${kisi.id}> adlı kişinin hiç uyarısı bulunmuyor.`)
 }
  
exports.conf = {
enabled: true,
guildOnly: false,
permLevel: 0,
aliases: []
}

exports.help = {
name: 'uyarılar',
  category: 'Yetkili'
}