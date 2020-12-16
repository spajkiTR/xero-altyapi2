const Discord = require('discord.js');
const db = require('quick.db');
const fs = require('fs');9

exports.run = async (client, message, args, err) => {
  let süre = db.get(`sure_${message.author.id}`)
  let zaman = db.get(`zaman_${message.author.id}`)
  let sebep = db.get(`mutesebep_${message.author.id}`)
  const ms = require('ms')
const moment = require('moment')

if(!message.member.roles.has('729267919992651806')) return message.channel.send(new Discord.RichEmbed().setColor('RANDOM').setDescription("Susturulmamışsın ki :d"));
  
const embed = new Discord.RichEmbed()
 .setColor('GREEN')
 .setAuthor(`${message.author.tag} (${message.author.id})`, `${message.author.avatarURL}`)
.addField(`Sebep`, `${sebep}`)
.addField(`Susturulmanın Biteceği Tarih`, `${moment(Date.now() + ms('3h') + ms((süre+zaman).replace('saniye', 's').replace('sn', 's').replace('dakika', 'm').replace('dk', 'm').replace('saat', 'h').replace('sa', 'h').replace('gün', 'd').replace('g', 'd').replace('yıl', 'y'))).format('LLLL')}`)
.setFooter('Morty Smith iyi muteler diler.')
.setTimestamp()
message.channel.send(embed)
};

exports.conf = {
  enabled: true,
  guildOnly: true,
permLevel: 0,
  aliases: []
};

exports.help = {
  name: "mutebilgi",
category:'Yetkili'
};