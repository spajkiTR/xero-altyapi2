const Discord = require('discord.js');
    exports.run = async (client, message, args, level) => { // eslint-disable-line no-unused-vars
    
    let member = args[0];
    if (isNaN(member)) return message.reply('Komudun doğru çalışabilmesi için, doğru ID girmelisin.');

    const sebep = args.splice(1, args.length).join(' ') || `Lütfen sebep belirtiniz.`;

    message.guild.ban(member, sebep+" | Yetkili: "+message.author.tag).then(() => {
        message.channel.send(`\`${member}\` ID'li kullanıcı **${sebep}** sebebiyle sunucudan yasaklandı.`);
            
  })
            .catch((err) => {
                console.log(err);
            });
    

};

exports.conf = {
    enabled: true,
    guildOnly: true,
    aliases: ['idban'],
    permLevel: 2
};

exports.help = {
    name: 'IDBan',
    category: '',
    description: 'Üyenin IDsi ile ona ban atarsınız.',
    usage: 'idban '
};  