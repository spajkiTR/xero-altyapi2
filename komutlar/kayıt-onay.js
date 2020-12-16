const Discord = require('discord.js')
const db = require('quick.db')

exports.run = async (client,message,args) => {
  if(!message.member.roles.has('784507334151110676')) return message.channel.send(new Discord.RichEmbed().setColor('RANDOM').setDescription("Yeterli yetkiniz bulunmuyor. Herhangi bir moderatör ile iletişime geçin."));
   let kisi = message.guild.member(message.mentions.users.first() || message.guild.members.get(args[0]));
    client.guilds.get('666614840709742624').members.get(kisi.id).removeRole('753271895356604538')
client.guilds.get('666614840709742624').members.get(kisi.id).addRole('702977037685489794')
  message.channel.send(`<@${kisi.id}> adlı kişinin kayıt işlemi tamamlandı.`)
     db.add(`kaydedilen.${message.author.id}`, 1);
}

exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: ['kaydet'],
    permLevel: 1
  };
  
  exports.help = {
    name: "kayıt-onay",
  category: 'Yetkili',
  description: 'İstediğiniz kişinin uyarılarını kaldırır.',
  usage: 'uyarı-kaldır <@kullanıcı>'
};