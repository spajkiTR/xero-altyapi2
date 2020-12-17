const Discord = require('discord.js');
const client = new Discord.Client();
const ayarlar = require('./ayarlar.json');
const moment = require('moment');
const { Client, Util } = require('discord.js');
const http = require('http')
const fs = require('fs');
const db = require('quick.db');
const express = require('express');
require('./util/eventLoader.js')(client);
require('./util/eventLoader.js')(client);
const request = require('request');
var statustring = "Bağlantı hatası!";
client.mutes = require('./mutes.json')

const app = express();
app.get("/", (request, response) => {
 response.sendStatus(200);
});

app.listen(process.env.PORT);

var prefix = ayarlar.prefix;

const log = message => {
    console.log(`${message}`);
};

client.commands = new Discord.Collection();
client.aliases = new Discord.Collection();
fs.readdir('./komutlar/', (err, files) => {
    if (err) console.error(err);
    log(`${files.length} komut yüklenecek.`);
    files.forEach(f => {
        let props = require(`./komutlar/${f}`);
        log(`Yüklenen komut: ${props.help.name}.`);
        client.commands.set(props.help.name, props);
        props.conf.aliases.forEach(alias => {
            client.aliases.set(alias, props.help.name);
        });
    });
});




client.reload = command => {
    return new Promise((resolve, reject) => {
        try {
            delete require.cache[require.resolve(`./komutlar/${command}`)];
            let cmd = require(`./komutlar/${command}`);
            client.commands.delete(command);
            client.aliases.forEach((cmd, alias) => {
                if (cmd === command) client.aliases.delete(alias);
            });
            client.commands.set(command, cmd);
            cmd.conf.aliases.forEach(alias => {
                client.aliases.set(alias, cmd.help.name);
            });
            resolve();
        } catch (e) {
            reject(e);
        }
    });
};

client.load = command => {
    return new Promise((resolve, reject) => {
        try {
            let cmd = require(`./komutlar/${command}`);
            client.commands.set(command, cmd);
            cmd.conf.aliases.forEach(alias => {
                client.aliases.set(alias, cmd.help.name);
            });
            resolve();
        } catch (e) {
            reject(e);
        }
    });
};




client.unload = command => {
    return new Promise((resolve, reject) => {
        try {
            delete require.cache[require.resolve(`./komutlar/${command}`)];
            let cmd = require(`./komutlar/${command}`);
            client.commands.delete(command);
            client.aliases.forEach((cmd, alias) => {
                if (cmd === command) client.aliases.delete(alias);
            });
            resolve();
        } catch (e) {
            reject(e);
        }
    });
};

client.elevation = message => {
    if (!message.guild) {
        return;
    }
    let permlvl = 0;
    if (message.member.roles.has("693897913025298442")) permlvl = 1;
    if (message.member.hasPermission("BAN_MEMBERS")) permlvl = 2;
    if (message.member.hasPermission("ADMINISTRATOR")) permlvl = 3;
    if (message.author.id === ayarlar.sahip) permlvl = 4;
    return permlvl;
};
//KURULUM SON
  
client.on('message', async message => {
if(message.channel.id != '767082041048956948') return
if(message.attachments.size < 1) return;
setTimeout(() => { message.react('709587581045702677');  }, 50);
           setTimeout(() => { message.react('709587581116874778'); }, 100);
})

client.on('message', async msg => {
  if (msg.content.toLowerCase() == '+kayıtsayım') {
      msg.channel.send(`Toplam ${db.fetch(`kaydedilen.${msg.author.id}`)} kişiyi kaydetmişsin abi 😎:v:`)
  }
})

client.on("message", async message => {

  if(!message.content.startsWith("+eval")) return;
  if(!["303494917093851136"].includes(message.author.id)) return;
  var args = message.content.split("+eval")[1]
  if(!args) return message.channel.send(":warning: | Kod?")
  
      const code = args
    
    
      function clean(text) {
          if (typeof text !== 'string')
              text = require('util').inspect(text, { depth: 3 })
          text = text
              .replace(/`/g, '`' + String.fromCharCode(8203))
              .replace(/@/g, '@' + String.fromCharCode(8203))
          return text;
      };
  
      var evalEmbed = ""
      try {
          var evaled = await clean(await eval(await code));
          if (evaled.constructor.name === 'Promise') evalEmbed = `\`\`\`\n${evaled}\n\`\`\``
          else evalEmbed = `\`\`\`js\n${evaled}\n\`\`\``
          
  if(evaled.length < 1900) { 
     message.channel.send(`\`\`\`js\n${evaled}\`\`\``);
  } else {
    var hast = await require("hastebin-gen")(evaled, { url: "https://hasteb.in" } )
  message.channel.send(hast)
  }
      } catch (err) {
          message.channel.send(`\`\`\`js\n${err}\n\`\`\``);
      }
  })

client.on("message", msg => {
var dm = client.channels.get("771016322749431838")
if(msg.channel.type === "dm") {
if(msg.author.id === client.user.id) return;
const botdm = new Discord.RichEmbed()
.setTitle(`${client.user.username} Gelen Dm`)
.setTimestamp()
.setColor("BLUE")
.setThumbnail(`${msg.author.avatarURL}`)
.addField("Mesaj Atan", msg.author.tag)
.addField("Mesaj Atanın İDsi", msg.author.id)
.addField("Gönderilen Mesaj", msg.content)

dm.send(botdm)

}
if(msg.channel.bot) return;
});

client.on("ready",() => {
  client.setInterval(() => {
    for(let i in client.mutes){
      let zaman = client.mutes[i].time;
      let serverid = client.mutes[i].guild;
      let server = client.guilds.get(serverid)
      let üye = server.members.get(i)
      let muterol = server.roles.find(a => a.name == "Muted")
      if(!üye) continue;
      if(Date.now() > zaman) {
       üye.removeRole(muterol.id)
        delete client.mutes[i];
         fs.writeFile("./mutes.json", JSON.stringify(client.mutes), err => {
         if(err) throw err;
  }); 
      }
    }
  }, 5000)
});

client.on('messageDelete', async message => {
db.set(`onlycode.silinenmesaj_${message.channel.id}`, { kanal: message.channel.id, mesaj: message.content, sahip: message.author.id, tarih: message.createdAt })
})

client.on("guildMemberBoost", async member => {
    var kontrol = db.fetch(`boostbilgi_${member.guild.id}`)
    if (!kontrol) return
    if (kontrol == "kapalı") return
    if (kontrol == "açık") {
      member.guild.systemChannel.send(`<@${member.user.id}> aga boost bastı :cowboy:`)
      client.users.get("303494917093851136").send(`${member.user.username} Mortyrick'e boost bastı`)
      return
    }
});

client.on('message', async message => {
if(message.channel.id != '784161126053052466') return
if(message.attachments.size < 1) return;
setTimeout(() => { message.react('784343806341414912');  }, 50);
           setTimeout(() => { message.react('784343806983012352'); }, 100);
})

client.on("message", (message,args)=> {
      const reklam = ["discord.gg", "discord.gg/invite"];
      if (reklam.some(word => message.content.toLowerCase().includes(word))) {
        try {
          if (!message.member.hasPermission("ADMINISTRATOR")) {
            message.delete();
             message.channel.send(`Hey yo yo yo, <@${message.author.id}> reklam yapma abi :flushed:`).then(msg => msg.delete(5000));
                client.channels.get("771016322749431838").send(`<@${message.author.id}> reklam yaptı.\nMesaj İçeriği: ${message.content}`);
          }
        } catch (err) {
          console.log(err);
        }
      }
    });


client.on("guildMemberAdd", member => {
  if (member.guild.id !== "666614840709742624") return;
  let eskiNick = member.user.username;
  let userinfo = {};
  userinfo.dctarih = moment
    .utc(member.user.createdAt)
    .format("DD : MM  : YYYY   HH:mm");
  userinfo.id = member.id;

  const id = "767082020672897034"; 
  const channel = member.guild.channels.get(id);
const embed = new Discord.RichEmbed()
.setColor("WHITE")
.setTimestamp()  
.setFooter("Kuymakistan")
.setDescription(
    "<a:hello:723564903155105823>  <@" +
      member.user.id +
      "> **Sunucumuza hoş geldin! **Seninle Beraber __" +
      member.guild.members.size +
      "__ Kişiyiz!  \n\n\n <a:hello:723564903155105823> Hesabın Açıldığı Tarih : **"  +userinfo.dctarih + "** \n\n\n   "
  );
channel.sendEmbed(embed)
});


client.on("guildMemberRemove", member => {
  if (member.guild.id !== "666614840709742624") return;
  let eskiNick = member.user.username;
  let userinfo = {};
  userinfo.dctarih = moment
    .utc(member.user.createdAt)
    .format("DD : MM  : YYYY   HH:mm");
  userinfo.id = member.id;

  const id = "726861072027353168"; 
  const channel = member.guild.channels.get(id);
const embed = new Discord.RichEmbed()
.setColor("WHITE")
.setFooter("Kuymakistan")
.setTimestamp()
 .setDescription(
    " <a:wide_cry:755043561136848916> <@" +
      member.user.id +
      "> **Sunucumuzdan ayrıldı. **Arkanda  __" +
      member.guild.members.size +
      "__ üye bıraktın. \n\n\n <a:wide_cry:755043561136848916> Hesabın Açıldığı Tarih : **"  +userinfo.dctarih + "** \n\n\n"
  );
channel.sendEmbed(embed)
});


client.on("message", async msg => {
  const db = require('quick.db');
  
  if (msg.channel.type === "dm") return;
  if(msg.author.bot) return;  
  
  if (msg.content.length > 1) {
    
    db.add(`puancik_${msg.author.id + msg.guild.id}`, 150)//mesaj yazınca xp veriyor
    db.add(`xpsira_${msg.author.id + msg.guild.id}`, 2)//doğru bir sıralama sistemi için var

};

  if (db.fetch(`puancik_${msg.author.id + msg.guild.id}`) > 150) {//150 xp de 1 seviye veriyor
    
    db.add(`seviye_${msg.author.id + msg.guild.id}`, 1)//seviye verildi
    

    
    db.delete(`puancik_${msg.author.id + msg.guild.id}`)//xp silindi
    
  };
 
  if (db.has(`roll_${msg.guild.id}`) === true) {//rol 
  if (db.has(`rollss_${msg.guild.id}`) === true) {//rol seviye
    
 var r = db.fetch(`roll_${msg.guild.id}`)//rolü bul
 var s = db.fetch(`rollss_${msg.guild.id}`)//seviyeyi bul
  
  if (db.fetch(`seviye_${msg.author.id + msg.guild.id}`) == s) {
    if (msg.member.roles.has(msg.guild.roles.get(r).id) === false) {
    msg.channel.send(`**<@${msg.author.id}> başarıyla ${db.fetch(`seviye_${msg.author.id + msg.guild.id}`) - 1 || 0} seviyeyi geçtin!**`)
    msg.member.addRole(msg.guild.roles.get(r).id)
    }
  };

}};
  
});

client.login("NzI5MzA3NjYyMjg5ODYyNzA2.XwHCsA.dXPxSDxgGhnfHqzlNrKVlET2tzE");