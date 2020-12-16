const Discord = require("discord.js");

exports.run = (client, message, args) => {
message.channel.send(`${client.guilds.reduce((a, b) => a + b.memberCount, 0).toLocaleString()} kişiyiz.`)
}
  exports.conf = {
 enabled: true,
 guildOnly: false,
 aliases: [],
 permLevel: 0
};

exports.help = {
 name: 'say',
 description: 'Son silinen mesajı gösterir.',
 usage: 'say'
};