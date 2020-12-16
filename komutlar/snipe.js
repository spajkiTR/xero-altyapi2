const Discord = require('discord.js');
const db = require('quick.db');
const ms = require('parse-ms')

exports.run = async (client, message, args, config) => {
  
  let timeout = 86400000
  
let onlycode = db.get(`onlycode.silinenmesaj_${message.channel.id}`)

   let günlük = await db.fetch(`günlük.${message.author.id}`);

    if (!günlük && timeout - (Date.now() - günlük) > 0) {
        let time = ms(timeout - (Date.now() - günlük));

        message.channel.send(`Zaten günlük ödülünü aldın. **${time.hours} saat ${time.minutes} dakika ${time.seconds} saniye** sonra tekrar gel!`)
    } else {
let embed = new Discord.RichEmbed()
 .setColor('GREEN')
 .setAuthor(client.users.get(onlycode.sahip).tag, client.users.get(onlycode.sahip).avatarURL)
 .addField(`Mesaj İçeriği`, onlycode.mesaj)
 .setFooter(`selamın aleyk`, `${client.user.avatarURL}`)
 .setTimestamp(onlycode.tarih) 
message.channel.send(embed)
}};

exports.conf = {
 enabled: true,
 guildOnly: false,
 aliases: [],
 permLevel: 4
};

exports.help = {
 name: 'snipe',
 description: 'Son silinen mesajı gösterir.',
 usage: 'snipe'
};