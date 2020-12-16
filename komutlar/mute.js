const Discord = require('discord.js');
const db = require('quick.db');
const ayarlar = require('../ayarlar.json')
const fs = require('fs')
const ms = require('ms')
const moment = require('moment')
moment.locale('tr')
exports.run = async(client, message, args, prefix) => {
//reboot atılınca bile gitmeyen mute yapıyorum çalanın ana skm 
  if(!message.member.hasPermission("MANAGE_MESSAGES")) return message.channel.send(ayarlar.hayır + " Bu komutu kullanabilmek için `Mesajları Yönet` Yetkisine Sahip Olmalısın.")
  if(!message.guild.members.get(client.user.id).hasPermission('MANAGE_ROLES')) return message.channel.send(`${ayarlar.hayır} Lütfen bota \`Rolleri Yönet\` yetkisi veriniz.`)
  let üye = message.mentions.members.first() || message.guild.members.get(args[0])
  if(!üye) return message.channel.send(`${ayarlar.hayır} Lütfen susturmak istediğin üyeyi etiketle.`)
  if(üye.id == message.author.id) return message.channel.send(`${ayarlar.hayır} Kendini susturamazsın.`)
    let süre = args[1];
  db.set(`sure_${üye.id}`, süre)
  let zaman = args[2];
  db.set(`zaman_${üye.id}`, süre)
  let sebep = args.slice(3).join(' ');
  db.set(`mutesebep_${üye.id}`, sebep)
  if(!süre || !zaman || zaman.includes('hafta') || zaman.includes('ay') || zaman !== "saniye" && zaman !== "sn" && zaman !== "dakika" && zaman !== "dk" && zaman !== "saat" && zaman !== "sa" && zaman !== "gün" && zaman !== "g" && zaman !== "yıl" && zaman !== "y") return message.reply(`${ayarlar.hayır} Lütfen bir zaman belirtiniz \`1s/1m/1h/1d\``)
//bahadır elleşme sikerim

 if(üye.highestRole.position >= message.member.highestRole.position) return message.reply(`Mutelemeye çalıştığın kişi ile aynı roldesin veya o kişi senden daha yüksek rolde.`);
  let rol = message.guild.roles.find(a => a.name == "Muted")
  if(!rol) {
    try {
            rol = await message.guild.createRole({name: 'Muted', reason: 'Mute rolüne ihtiyacımız var!', color: '#000000', permissions: []});
      message.guild.channels.forEach(async (channel, id) => {
        await channel.overwritePermissions(rol, {
          SEND_MESSAGES: false,
          ADD_REACTİONS: false
        })
      })
    } catch(e) {
      console.log(e.stack)
    }
  }
  if(üye.roles.has(x => x.id == rol.id)) return message.channel.send(`Bu üye zaten susturulmuş!`)
  console.log(ms(zaman))
  client.mutes[üye.id] = {
    guild: message.guild.id,
    time: Date.now() + ms((süre+zaman).replace('saniye', 's').replace('sn', 's').replace('dakika', 'm').replace('dk', 'm').replace('saat', 'h').replace('sa', 'h').replace('gün', 'd').replace('g', 'd').replace('yıl', 'y'))
  }
  fs.writeFile("./mutes.json", JSON.stringify(client.mutes, null, 4), err => {
    if(err) throw err;
    message.channel.send(
      new Discord.RichEmbed().setColor('RANDOM').setDescription( `\`\`${üye.user.tag}\`\` adlı üyeyi başarıyla bu \`\`${moment(Date.now() + ms('3h') + ms((süre+zaman).replace('saniye', 's').replace('sn', 's').replace('dakika', 'm').replace('dk', 'm').replace('saat', 'h').replace('sa', 'h').replace('gün', 'd').replace('g', 'd').replace('yıl', 'y'))).format('LLLL')}\`\` tarihine kadar susturdum.`))
    let sebep = args.slice(3).join(' ');
    üye.send(
      new Discord.RichEmbed().setDescription(
        `**${message.guild.name}** adlı sunucudan ${message.author.username}#${message.author.discriminator} tarafından bu ${moment(Date.now() + ms('3h') + ms((süre+zaman).replace('saniye', 's').replace('sn', 's').replace('dakika', 'm').replace('dk', 'm').replace('saat', 'h').replace('sa', 'h').replace('gün', 'd').replace('g', 'd').replace('yıl', 'y'))).format('LLLL')} tarihine kadar susturuldun. \n \`\`\`Susturulma Nedenin: ${sebep}\`\`\``
      ))
  });  
  
    let user = message.mentions.users.first();

  await üye.addRole(rol.id)
    db.add(`durumpuani_${üye.id}`, -40)
  client.channels.get('726802892555550791').send(
  new Discord.RichEmbed()
    .setColor('GREEN')
    .setTimestamp()
    .addField('Eylem:', 'Mute')
    .addField('Kullanıcı:', `${user.username}#${user.discriminator} (${user.id})`)
    .addField('Yetkili:', `${message.author.username}#${message.author.discriminator}`)
    .addField('Sebep', `sebep`)
)
};  

exports.conf = {
  enabled: true,
  guildOnly: false, 
  aliases: [], 
  permLevel: 0,
  category: '',
  dbl: false
};

exports.help = {
  name: 'mute',
  description: '',
  usage: ''
};