require('dotenv').config();
const { Client, GatewayIntentBits, PermissionFlagsBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

// Create client with necessary intents
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildModeration
    ]
});

// Store reaction roles configuration
const reactionRoles = new Map();

// Constants
const CONFIRMATION_DELETE_DELAY = 5000;
const TIME_REGEX = /^(\d+)([smhd])$/;

// Bot ready event
client.once('ready', () => {
    console.log(`✅ Bot connecté en tant que ${client.user.tag}`);
    console.log(`📊 Serveurs: ${client.guilds.cache.size}`);
    console.log(`👥 Utilisateurs: ${client.guilds.cache.reduce((a, g) => a + g.memberCount, 0)}`);
    
    // Set bot status
    client.user.setActivity('!help pour les commandes', { type: 3 }); // Type 3 = Watching
});

// Message event handler
client.on('messageCreate', async (message) => {
    // Ignore bot messages
    if (message.author.bot) return;
    
    // Command prefix
    const prefix = '!';
    if (!message.content.startsWith(prefix)) return;
    
    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();
    
    try {
        // ===== BASIC COMMANDS =====
        
        if (command === 'ping') {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('🏓 Pong!')
                .setDescription(`Latence: ${client.ws.ping}ms`)
                .setTimestamp();
            
            await message.reply({ embeds: [embed] });
        }
        
        if (command === 'help' || command === 'aide') {
            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('📋 Commandes du Bot ZK')
                .setDescription('Voici toutes les commandes disponibles:')
                .addFields(
                    { name: '**Commandes Basiques**', value: '`!ping` - Vérifie la latence du bot\n`!help` - Affiche ce message d\'aide\n`!serveur` - Informations sur le serveur', inline: false },
                    { name: '**Commandes de Modération**', value: '`!kick @utilisateur [raison]` - Expulse un membre\n`!ban @utilisateur [raison]` - Bannit un membre\n`!unban ID [raison]` - Débannit un membre\n`!timeout @utilisateur <durée> [raison]` - Timeout un membre\n`!clear <nombre>` - Supprime des messages (max 100)', inline: false },
                    { name: '**Rôles par Réaction**', value: '`!reactionrole <emoji> <@role>` - Configure un rôle par réaction\n`!listroles` - Liste les rôles par réaction configurés', inline: false }
                )
                .setFooter({ text: 'Bot ZK - Modération et Rôles par Réaction' })
                .setTimestamp();
            
            await message.reply({ embeds: [embed] });
        }
        
        if (command === 'serveur' || command === 'server') {
            const { guild } = message;
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle(`📊 Informations sur ${guild.name}`)
                .setThumbnail(guild.iconURL({ dynamic: true }))
                .addFields(
                    { name: '👑 Propriétaire', value: `<@${guild.ownerId}>`, inline: true },
                    { name: '👥 Membres', value: `${guild.memberCount}`, inline: true },
                    { name: '📅 Créé le', value: guild.createdAt.toLocaleDateString('fr-FR'), inline: true },
                    { name: '📝 Rôles', value: `${guild.roles.cache.size}`, inline: true },
                    { name: '💬 Salons', value: `${guild.channels.cache.size}`, inline: true },
                    { name: '😀 Emojis', value: `${guild.emojis.cache.size}`, inline: true }
                )
                .setTimestamp();
            
            await message.reply({ embeds: [embed] });
        }
        
        // ===== MODERATION COMMANDS =====
        
        if (command === 'kick') {
            // Check permissions
            if (!message.member.permissions.has(PermissionFlagsBits.KickMembers)) {
                return message.reply('❌ Vous n\'avez pas la permission d\'expulser des membres!');
            }
            
            if (!message.guild.members.me.permissions.has(PermissionFlagsBits.KickMembers)) {
                return message.reply('❌ Je n\'ai pas la permission d\'expulser des membres!');
            }
            
            const member = message.mentions.members.first();
            if (!member) {
                return message.reply('❌ Vous devez mentionner un utilisateur à expulser!');
            }
            
            if (member.id === message.author.id) {
                return message.reply('❌ Vous ne pouvez pas vous expulser vous-même!');
            }
            
            if (member.roles.highest.position >= message.member.roles.highest.position) {
                return message.reply('❌ Vous ne pouvez pas expulser ce membre (rôle supérieur ou égal)!');
            }
            
            const reason = args.slice(1).join(' ') || 'Aucune raison fournie';
            
            try {
                await member.kick(reason);
                
                const embed = new EmbedBuilder()
                    .setColor('#ff0000')
                    .setTitle('👢 Membre Expulsé')
                    .setDescription(`${member.user.tag} a été expulsé du serveur`)
                    .addFields(
                        { name: 'Raison', value: reason },
                        { name: 'Modérateur', value: message.author.tag }
                    )
                    .setTimestamp();
                
                await message.reply({ embeds: [embed] });
            } catch (error) {
                console.error(error);
                await message.reply('❌ Erreur lors de l\'expulsion du membre.');
            }
        }
        
        if (command === 'ban') {
            // Check permissions
            if (!message.member.permissions.has(PermissionFlagsBits.BanMembers)) {
                return message.reply('❌ Vous n\'avez pas la permission de bannir des membres!');
            }
            
            if (!message.guild.members.me.permissions.has(PermissionFlagsBits.BanMembers)) {
                return message.reply('❌ Je n\'ai pas la permission de bannir des membres!');
            }
            
            const member = message.mentions.members.first();
            if (!member) {
                return message.reply('❌ Vous devez mentionner un utilisateur à bannir!');
            }
            
            if (member.id === message.author.id) {
                return message.reply('❌ Vous ne pouvez pas vous bannir vous-même!');
            }
            
            if (member.roles.highest.position >= message.member.roles.highest.position) {
                return message.reply('❌ Vous ne pouvez pas bannir ce membre (rôle supérieur ou égal)!');
            }
            
            const reason = args.slice(1).join(' ') || 'Aucune raison fournie';
            
            try {
                await member.ban({ reason, deleteMessageDays: 1 }); // Delete 1 day of messages
                
                const embed = new EmbedBuilder()
                    .setColor('#ff0000')
                    .setTitle('🔨 Membre Banni')
                    .setDescription(`${member.user.tag} a été banni du serveur`)
                    .addFields(
                        { name: 'Raison', value: reason },
                        { name: 'Modérateur', value: message.author.tag }
                    )
                    .setTimestamp();
                
                await message.reply({ embeds: [embed] });
            } catch (error) {
                console.error(error);
                await message.reply('❌ Erreur lors du bannissement du membre.');
            }
        }
        
        if (command === 'unban') {
            // Check permissions
            if (!message.member.permissions.has(PermissionFlagsBits.BanMembers)) {
                return message.reply('❌ Vous n\'avez pas la permission de débannir des membres!');
            }
            
            if (!message.guild.members.me.permissions.has(PermissionFlagsBits.BanMembers)) {
                return message.reply('❌ Je n\'ai pas la permission de débannir des membres!');
            }
            
            const userId = args[0];
            if (!userId) {
                return message.reply('❌ Vous devez fournir l\'ID de l\'utilisateur à débannir!');
            }
            
            const reason = args.slice(1).join(' ') || 'Aucune raison fournie';
            
            try {
                await message.guild.members.unban(userId, reason);
                
                const embed = new EmbedBuilder()
                    .setColor('#00ff00')
                    .setTitle('✅ Membre Débanni')
                    .setDescription(`L'utilisateur avec l'ID ${userId} a été débanni`)
                    .addFields(
                        { name: 'Raison', value: reason },
                        { name: 'Modérateur', value: message.author.tag }
                    )
                    .setTimestamp();
                
                await message.reply({ embeds: [embed] });
            } catch (error) {
                console.error(error);
                await message.reply('❌ Erreur lors du débannissement (vérifiez l\'ID).');
            }
        }
        
        if (command === 'timeout' || command === 'mute') {
            // Check permissions
            if (!message.member.permissions.has(PermissionFlagsBits.ModerateMembers)) {
                return message.reply('❌ Vous n\'avez pas la permission de timeout des membres!');
            }
            
            if (!message.guild.members.me.permissions.has(PermissionFlagsBits.ModerateMembers)) {
                return message.reply('❌ Je n\'ai pas la permission de timeout des membres!');
            }
            
            const member = message.mentions.members.first();
            if (!member) {
                return message.reply('❌ Vous devez mentionner un utilisateur à timeout!');
            }
            
            if (member.id === message.author.id) {
                return message.reply('❌ Vous ne pouvez pas vous timeout vous-même!');
            }
            
            if (member.roles.highest.position >= message.member.roles.highest.position) {
                return message.reply('❌ Vous ne pouvez pas timeout ce membre (rôle supérieur ou égal)!');
            }
            
            const duration = args[1];
            if (!duration) {
                return message.reply('❌ Vous devez spécifier une durée (ex: 10m, 1h, 1d)!');
            }
            
            // Parse duration
            const match = duration.match(TIME_REGEX);
            
            if (!match) {
                return message.reply('❌ Format de durée invalide! Utilisez: s (secondes), m (minutes), h (heures), d (jours)');
            }
            
            const timeValue = parseInt(match[1]);
            const timeUnit = match[2];
            
            let milliseconds;
            switch (timeUnit) {
                case 's': milliseconds = timeValue * 1000; break;
                case 'm': milliseconds = timeValue * 60 * 1000; break;
                case 'h': milliseconds = timeValue * 60 * 60 * 1000; break;
                case 'd': milliseconds = timeValue * 24 * 60 * 60 * 1000; break;
            }
            
            // Max timeout is 28 days
            if (milliseconds > 28 * 24 * 60 * 60 * 1000) {
                return message.reply('❌ La durée maximale est de 28 jours!');
            }
            
            const reason = args.slice(2).join(' ') || 'Aucune raison fournie';
            
            try {
                await member.timeout(milliseconds, reason);
                
                const embed = new EmbedBuilder()
                    .setColor('#ff9900')
                    .setTitle('⏰ Membre en Timeout')
                    .setDescription(`${member.user.tag} a été mis en timeout`)
                    .addFields(
                        { name: 'Durée', value: duration },
                        { name: 'Raison', value: reason },
                        { name: 'Modérateur', value: message.author.tag }
                    )
                    .setTimestamp();
                
                await message.reply({ embeds: [embed] });
            } catch (error) {
                console.error(error);
                await message.reply('❌ Erreur lors du timeout du membre.');
            }
        }
        
        if (command === 'clear' || command === 'purge') {
            // Check permissions
            if (!message.member.permissions.has(PermissionFlagsBits.ManageMessages)) {
                return message.reply('❌ Vous n\'avez pas la permission de supprimer des messages!');
            }
            
            if (!message.guild.members.me.permissions.has(PermissionFlagsBits.ManageMessages)) {
                return message.reply('❌ Je n\'ai pas la permission de supprimer des messages!');
            }
            
            const amount = parseInt(args[0]);
            
            if (isNaN(amount) || amount < 1 || amount > 100) {
                return message.reply('❌ Vous devez spécifier un nombre entre 1 et 100!');
            }
            
            try {
                // Delete the specified amount plus the command message itself
                const deleted = await message.channel.bulkDelete(amount + 1, true);
                
                const reply = await message.channel.send(`✅ ${deleted.size - 1} message(s) supprimé(s)!`);
                
                // Delete confirmation message after 5 seconds
                const CONFIRMATION_DELETE_DELAY = 5000;
                setTimeout(() => reply.delete().catch(() => {}), CONFIRMATION_DELETE_DELAY);
            } catch (error) {
                console.error(error);
                await message.reply('❌ Erreur lors de la suppression des messages (messages trop anciens?).');
            }
        }
        
        // ===== REACTION ROLES =====
        
        if (command === 'reactionrole' || command === 'rr') {
            // Check permissions
            if (!message.member.permissions.has(PermissionFlagsBits.ManageRoles)) {
                return message.reply('❌ Vous n\'avez pas la permission de gérer les rôles!');
            }
            
            if (!message.guild.members.me.permissions.has(PermissionFlagsBits.ManageRoles)) {
                return message.reply('❌ Je n\'ai pas la permission de gérer les rôles!');
            }
            
            const emoji = args[0];
            const role = message.mentions.roles.first();
            
            if (!emoji || !role) {
                return message.reply('❌ Usage: `!reactionrole <emoji> <@role>`\nRépondez à un message pour y ajouter la réaction, ou utilisez cette commande dans un message normal pour créer un nouveau message de rôle.');
            }
            
            let targetMessage;
            
            // Check if this is a reply to another message
            if (message.reference) {
                try {
                    targetMessage = await message.channel.messages.fetch(message.reference.messageId);
                } catch (error) {
                    return message.reply('❌ Impossible de récupérer le message cible.');
                }
            } else {
                // Create a new message for reaction roles
                const roleEmbed = new EmbedBuilder()
                    .setColor('#0099ff')
                    .setTitle('🎭 Rôles par Réaction')
                    .setDescription(`Réagissez avec ${emoji} pour obtenir le rôle ${role}`)
                    .setFooter({ text: 'Cliquez sur la réaction pour obtenir/retirer le rôle' })
                    .setTimestamp();
                
                targetMessage = await message.channel.send({ embeds: [roleEmbed] });
            }
            
            // Store reaction role configuration
            const messageId = targetMessage.id;
            reactionRoles.set(`${messageId}_${emoji}`, role.id);
            
            // Add reaction to the message
            try {
                await targetMessage.react(emoji);
                
                const embed = new EmbedBuilder()
                    .setColor('#00ff00')
                    .setTitle('✅ Rôle par Réaction Configuré')
                    .setDescription(`Réagissez avec ${emoji} sur le message pour obtenir le rôle ${role}`)
                    .setTimestamp();
                
                await message.reply({ embeds: [embed] });
            } catch (error) {
                console.error(error);
                await message.reply('❌ Erreur: Emoji invalide ou impossible à ajouter.');
            }
        }
        
        if (command === 'listroles' || command === 'listrr') {
            if (reactionRoles.size === 0) {
                return message.reply('❌ Aucun rôle par réaction configuré pour le moment.');
            }
            
            const rolesList = [];
            reactionRoles.forEach((roleId, key) => {
                const [messageId, emoji] = key.split('_');
                const role = message.guild.roles.cache.get(roleId);
                if (role) {
                    rolesList.push(`${emoji} ➜ ${role}`);
                }
            });
            
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('📋 Rôles par Réaction Configurés')
                .setDescription(rolesList.join('\n') || 'Aucun rôle configuré')
                .setTimestamp();
            
            await message.reply({ embeds: [embed] });
        }
        
    } catch (error) {
        console.error('Erreur lors du traitement de la commande:', error);
        await message.reply('❌ Une erreur est survenue lors de l\'exécution de la commande.').catch(() => {});
    }
});

// Reaction add event for reaction roles
client.on('messageReactionAdd', async (reaction, user) => {
    // Ignore bot reactions
    if (user.bot) return;
    
    // Fetch partial reactions
    if (reaction.partial) {
        try {
            await reaction.fetch();
        } catch (error) {
            console.error('Erreur lors du fetch de la réaction:', error);
            return;
        }
    }
    
    const key = `${reaction.message.id}_${reaction.emoji.name}`;
    const roleId = reactionRoles.get(key);
    
    if (roleId) {
        const member = reaction.message.guild.members.cache.get(user.id);
        const role = reaction.message.guild.roles.cache.get(roleId);
        
        if (member && role) {
            try {
                await member.roles.add(role);
                console.log(`✅ Rôle ${role.name} ajouté à ${user.tag}`);
            } catch (error) {
                console.error('Erreur lors de l\'ajout du rôle:', error);
            }
        }
    }
});

// Reaction remove event for reaction roles
client.on('messageReactionRemove', async (reaction, user) => {
    // Ignore bot reactions
    if (user.bot) return;
    
    // Fetch partial reactions
    if (reaction.partial) {
        try {
            await reaction.fetch();
        } catch (error) {
            console.error('Erreur lors du fetch de la réaction:', error);
            return;
        }
    }
    
    const key = `${reaction.message.id}_${reaction.emoji.name}`;
    const roleId = reactionRoles.get(key);
    
    if (roleId) {
        const member = reaction.message.guild.members.cache.get(user.id);
        const role = reaction.message.guild.roles.cache.get(roleId);
        
        if (member && role) {
            try {
                await member.roles.remove(role);
                console.log(`✅ Rôle ${role.name} retiré de ${user.tag}`);
            } catch (error) {
                console.error('Erreur lors du retrait du rôle:', error);
            }
        }
    }
});

// Error handling
client.on('error', console.error);

process.on('unhandledRejection', error => {
    console.error('Unhandled promise rejection:', error);
});

// Login to Discord
client.login(process.env.DISCORD_TOKEN);
