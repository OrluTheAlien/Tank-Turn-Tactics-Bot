const { SlashCommandBuilder } = require('discord.js');
const fs = require('node:fs');

module.exports = {
	data: new SlashCommandBuilder().setName('players').setDescription('List the players registered, and their emojis'),
	async execute(interaction) {

        const registeredPlayers = JSON.parse(await fs.readFileSync('registeredPlayers.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return;
        }
            //console.log('File contents:', data);
        }));

		let playerlist = "**Registered players:**\n\n"

        for (let i = 0; i < registeredPlayers.emojis.length; i++) {
            playerlist = playerlist + `${registeredPlayers.players[i]}: ${registeredPlayers.emojis[i]}\n`
        }

		await interaction.reply({content: playerlist, flags: 64});
	},
};