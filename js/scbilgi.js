const Discord = require('discord.js');
const ayarlar = require('../ayarlar.json');

exports.run = (bot, msg, params) => {
 if (!msg.guild) {
  const ozelmesajuyari = new Discord.RichEmbed()
  .setDescription(`:x: Bu komut özel mesajlarda kullanıma kapatılmıştır.`)
  return msg.author.send(ozelmesajuyari); }
if (msg.author.bot === true) {
  return;
}
const embed = new Discord.RichEmbed()
.setTitle("Sunucu İstatistikleri;")
 .setColor("BLUE")
.addField(`Kullanıcılar/Üyeler [${msg.guild.memberCount}]`, `${msg.guild.members.filter(m => m.user.presence.status === "online").size} Çevrimiçi \n${msg.guild.members.filter(m => m.user.presence.status === "offline").size} Rahatsız Etmeyin \n${msg.guild.members.filter(m => m.user.bot).size} Kullanıcı`, true)
.setFooter(`${msg.author.username} tarafından istendi.`, msg.author.avatarURL)
msg.channel.send(embed)
};
exports.conf = {
   enabled: true,
   guildOnly: true,
   aliases: ["sunucu-istatistik", "server-info", "scbilgi"],
   permLevel: 0
 };

 exports.help = {
   name: 'sunucu-istatistik',
   description: 'Sunucu istatiğini gösterir.',
   usage: 'sunucu-istatistik'
 };