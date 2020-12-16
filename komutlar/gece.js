const Discord = require('discord.js');
exports.run = (client, message, args) => {
  if(!message.member.roles.has('749357302926147665')) return message.channel.send(new Discord.RichEmbed().setColor('RED')
                           .setDescription("Oyun yönetici değilsin."));                                 
if(args[0] === `sabah`) {
  message.delete()
    client.channels.get('726793336937119764').overwritePermissions(message.guild.id, { SPEAK: null})
message.channel.overwritePermissions(message.guild.id, { SEND_MESSAGES: null })
message.channel.send(`:chicken: Horozlar ötüyor, uyanın ahali!`)
return;
}
if(args[0] === `akşam`) {
    message.delete()
  client.channels.get('726793336937119764').overwritePermissions(message.guild.id, { SPEAK: false})
message.channel.overwritePermissions(message.guild.id, { SEND_MESSAGES: false })
message.channel.send(`:night_with_stars: Karanlık çöktü, tatlı rüyalar!`)
}
},

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ['saat'],
  permLevel: 4
};

exports.help = {
  name: 'zaman',
  description: 'Bulunulan kanalı belirtilen süreyle kilitler.',
  usage: 'kanal-kilit'
};