const Discord = require('discord.js')

exports.run = async (client, message, args) => {
        let mesaj = args.slice(0).join(' ');
  if(message.channel.type!="dm") {
    message.delete();
    message.channel.send('bu komutu sadece dmden kullanabilirsin')
  }
  if(message.channel.type == "dm") {
client.users.get(`${message.author.id}`).send("İtirafın tamamen anonim olarak <#767024548251303966>'da paylaşıldı.")
client.channels.get("767024548251303966").send(new Discord.RichEmbed().setColor('RANDOM').setAuthor(`Mortyrick Arınma Gecesi!`, `${client.user.avatarURL}`).setDescription(`İtiraf ediyorum <a:sey:749290643167379559>, ${mesaj}`).setFooter(`sonumuz hiç hayırlı olmayacak`))
  }
  }
  
exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ["itiraf", "itiraf-et"],
    permLevel: 4
  };
  
  exports.help = {
    name: "itirafet",
  category: 'Yetkili',
  description: 'İstediğiniz kişinin uyarılarını kaldırır.',
  usage: 'uyarı-kaldır <@kullanıcı>'
};