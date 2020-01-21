const Discord = require('discord.js')
const db = require('quick.db')

module.exports.run = async (client, message, args, config) => {
    var link = [`https://discordapp.com/oauth2/authorize?client_id=${args[0]}&scope=bot&permissions=2146958847`]
    if (!args[0]) {
        return message.channel.send('**Göndereceğin miktarı belirt!**')
    }
    if (message.content.includes('-')) {
        return message.channel.send('**Negatif harf giremezsin!**')
    }
var linkcik = link[Math.floor(Math.random() * link.length)];
  const embed = new Discord.RichEmbed()
  .setTitle('Botun Davet Linki')
  .setURL(linkcik)
  .setColor('GREEN')
  .setFooter('Bot Davet Etme')
  .setDescription(`**${message.author.tag}, Başarılı! `+args[0]+` ID'li botun davet linki!**`)
    message.author.send(embed)
message.channel.send('**Özelden Gönderdim**')   
      }

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ['bl'],
  permLevel: 0
};

exports.help = {
  name: 'davetlinki',
  description: 'fb',
  usage: 'fb'
};