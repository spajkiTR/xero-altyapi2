const Discord = require('discord.js')

exports.run = (client, message, args) => {
  let üye = message.mentions.members.first() || message.guild.members.get(args[0])
  if(!üye) return message.channel.send(`:x: Lütfen susturmak istediğin üyeyi etiketle.`)
  if(üye.id == message.author.id) return message.channel.send(`:x: Kendini susturamazsın.`)
  
  if(!üye.roles.has('729267919992651806')) return message.channel.send(new Discord.RichEmbed().setColor('RANDOM').setDescription("Bu kullanıcı susturulmamış."));
  
üye.removeRole('729267919992651806')
  message.channel.send(`${üye} adlı kişinin susturulması kaldırıldı.`)

}
exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ['mute-kaldır'],
  permLevel: 0
};

exports.help = {
  name: 'unmute',
  description: 'rolinfo | Rol hakkında bilgi verir.',
  usage: 'rolinfo <rolismi>'
};
