const Discord = require('discord.js')


exports.run = async(client, message, args) => {



      let isEnabled;
      message.reply("İşlem başarılı, en yakın zamanda yetkililer tarafından rolünüz verilecektir.");
      let mesaj = args.slice(0).join(' ');
      let chan = message.channel;
      let destekKanal = "784149632967901184";
  client.channels.get('784149632967901184').send(`<@${message.author.id}>`)
      const embed = new Discord.RichEmbed()
        .addField('Rank Bildirildi')
        .setAuthor(`${message.author.tag} (${message.author.id})`, `${message.author.avatarURL}`)
        .setColor("RANDOM")
        .addField(`Bilgiler`, `**Rank Bildiren**: ${message.author.tag} (<@${message.author.id}>) \n${mesaj}`)
        .setFooter("spajki yapmış 😎😮")
        .setTimestamp()
      client.channels.get(destekKanal).send({
        embed: embed
      });
      }
    


  exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: [],
  permLevel: 0
};

exports.help = {
  name: 'rank-bildir',
  description: 'KullanÄ±m: b!bug-bildir (bug) Bot HakkÄ±nda bug bildirir.',
  usage: 'b!bug-bildir'
};