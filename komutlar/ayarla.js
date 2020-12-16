const db = require("quick.db")
exports.run = async function(client, message, args) {
const Discord = require('discord.js')
const embed = new Discord.RichEmbed()

const secenek = args[0]
const metin = args.slice(1).join(' ');
  
  if(secenek == 'yardım') {
    message.channel.send('kısabilgi ayarlamak icin **+ayarla kısa-bilgi aminan kodumun hayati** yazman gerekiyor tabi istedigin yazabilirsiniz oraya cok uzun olmasin yeterki. hakkindayi ayarlarkende ayni **+ayarla hakkında kotu birimiyim ben aaaaaiii** gibi bisey yazabilirisn')
  }
  
  if(secenek == 'hakkında') {
    db.set(`hakkinda_${message.author.id}`, metin)
    message.channel.send('yaptım ' + metin + ' :/')
  }
  if(secenek == 'kısa-bilgi'){
        db.set(`kisabilgi_${message.author.id}`, metin)
        message.channel.send('yaptım ' + metin  + ' :/')
  }
};
module.exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["ayarla"],
  permLevel: 0
};

module.exports.help = {
  name: 'config',
  description: '',
  usage: ''
};