const discord = require('discord.js');

exports.run = async (client, message, args) => {
message.channel.send(`**${client.ping}**ms maşallah`)
}

exports.conf = {
  enabled: true,
  guildOnly: true,
permLevel: 0,
  aliases: []
};

exports.help = {
  name: "ping",
category:'Yetkili'
};