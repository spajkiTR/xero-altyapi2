const Discord = require("discord.js");

exports.run = (client, message, args) => {
message.channel.send(`https://cdn.discordapp.com/attachments/726767412707459142/775078863226142750/1604863590271.mp4`)
}
  exports.conf = {
 enabled: true,
 guildOnly: false,
 aliases: [],
 permLevel: 2
};

exports.help = {
 name: 'hokuspokus',
 description: 'Son silinen mesajı gösterir.',
 usage: 'say'
};