const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('ping').setDescription('Replies with Pong!'),
	async execute(interaction) {
        const file = "./" + interaction.user.username + ".json";
        const response = await fetch(file);
        const player = await response.json();

		await interaction.reply({ content: player.emoji, ephemeral: true }); 
	},
};