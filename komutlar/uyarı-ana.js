const Discord = require('discord.js');
const db = require('quick.db');

exports.run = async(client,message,args) => {

 var rol = await db.fetch(`uyarıyetkilirol_${message.guild.id}`, rol)
if(!message.member.roles.has(db.fetch(`uyarıyetkilirol_${message.guild.id}`))) return message.channel.send(new Discord.RichEmbed().setColor('ff0000')
.setDescription("Bu Komutu Kullanmak İçin uyarı yetkili rolde bulunmanız gerekmektedir."));

 let kisi = message.guild.member(message.mentions.users.first() || message.guild.members.get(args[0]));
  if(!kisi) return message.channel.send(new Discord.RichEmbed().setColor('BLACK').setDescription(`**:warning: Lütfen bir kullanıcı etiketleyiniz!**`))

let uyarı = args.slice(1).join(' ');
  if (uyarı.length < 1) return message.channel.send(new Discord.RichEmbed().setColor('BLACK').setDescription('Bir neden yazmalısın!'));

  db.set(`uyarı_${kisi.id}`, uyarı)
   db.add(`uyarısayı_${kisi.id}`, 1);
    let sayı = db.get(`uyarısayı_${kisi.id}`);
  message.channel.send(new Discord.RichEmbed().setColor('BLACK').setDescription(`${kisi} Adlı kişiye uyarı verildi. \nArtık ${sayı} uyarısı var.`))
 const dmlog = db.get(`dmlog_${message.guild.id}`);

  if (dmlog == "açık") {
    kisi.send(
      new Discord.RichEmbed().setDescription(
        `**${message.guild.name}** adlı sunucudan ${message.author.username}#${message.author.discriminator} tarafından uyarıldın. \n \`\`\`Uyarı sayın: ${sayı}\`\`\`   \`\`\`Uyarı nedeni: ${uyarı}\`\`\``
      )
    );
  }
  let user = message.mentions.users.first();

 let uyarılog = db.get(`uyarılog_${message.guild.id}`)
const uyarı_log = client.channels.get(uyarılog);
    uyarı_log.send(
new Discord.RichEmbed()
    .setColor('GREEN')
    .setTimestamp()
    .addField('Eylem:', 'Uyarı')
    .addField('Kullanıcı:', `${user.username}#${user.discriminator} (${user.id})`)
    .addField('Yetkili:', `${message.author.username}#${message.author.discriminator}`)
    .addField('Sebep', uyarı)
)
db.set(`sebep.${kisi.id}`, args.slice(1).join(' '))
  db.add(`durumpuani_${kisi.id}`, -30)
  }

exports.conf = {
    enabled: true,
    guildOnly: false,
    aliases: [],
    permLevel: 0
  };
  
  exports.help = {
    name: "uyar",
  category: 'Yetkili',
  description: 'İstediğiniz kişiyi uyarır.',
  usage: 'uyar <@kişi-etiket> <sebep>'
};