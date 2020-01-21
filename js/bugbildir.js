const Discord = require('discord.js');
const ayarlar = require('../ayarlar.json');
const client = new Discord.Client();

module.exports.run = async (bot, message, args) => {
message.delete()
let bug = args.join(" ").slice(0);
let user = message.author.username;
let guild = message.guild.name;
let guildid = message.guild.id;
let kanal = message.channel.name;
let channel = bot.channels.get("661877590151397376")//bug repot kanal id
let embed = new Discord.RichEmbed()
.setTitle("Bug Report")
.setThumbnail(client.user.avatarURL)
.addField("Bug", bug)
.addField("Report Eden", user, true)
.addField("Sunucu", guild, true)
.addField("Sunucu ID", guildid, true)
.addField("Kanal", kanal, true)
.setColor("#f49542")

message.channel.send(":white_check_mark:  **| Bug Report Başarı İle İletildi.**")
channel.send(embed).then(i => i.react("🔨"))

  

}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: [],
  permLevel: 0  
};

exports.help = {
  name: 'bug-bildir',
  description: 'Bug Bildirirler .',
  usage: 'bug-bildir'
} 
