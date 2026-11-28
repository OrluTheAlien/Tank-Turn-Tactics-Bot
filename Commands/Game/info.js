const { SlashCommandBuilder } = require('discord.js');
const fs = require('node:fs');

module.exports = {
    data: new SlashCommandBuilder().setName('info').setDescription('Gives information about the player'),
    async execute(interaction) {
        const playerData = JSON.parse(await fs.readFileSync(`./${interaction.user.username.toString()}.json`, 'utf8', (err, data) => {
                if (err) {
                    console.error('Error reading file:', err);
                    return;
                }
                    //console.log('File contents:', data);
                }));

        const registeredPlayers = JSON.parse(await fs.readFileSync(`registeredPlayers.json`, 'utf8', (err, data) => {
                if (err) {
                    console.error('Error reading file:', err);
                    return;
                }
                    //console.log('File contents:', data);
                }));

        const replyData = "Emoji: " + playerData.emoji + "\nHP: " + playerData.HP + "\nAP: " + playerData.AP + "\nRange: " + playerData.R + "\nX: " + (playerData.X + 1) + "\nY: " + (playerData.Y + 1) + "\n\nDay - " + registeredPlayers.day;

        await interaction.reply({content: replyData, flags: 64});
    },
};