const db = require("quick.db")
exports.run = async function(client, message, args) {
const Discord = require('discord.js')
const embed = new Discord.RichEmbed()

 let kisi = message.guild.member(message.mentions.users.first() || message.guild.members.get(args[0]));

  message.reply(`${kisi}yi sikio`)
};
module.exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["gtten"],
  permLevel: 2
};

module.exports.help = {
  name: 'gottensik',
  description: '',
  usage: ''
};