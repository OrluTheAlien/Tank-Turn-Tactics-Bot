const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('ping').setDescription('Does whatever simple thing I need it to...'),
	async execute(interaction) {
        const file = "./" + interaction.user.username + ".json";
        const response = await fetch("./orluthealien.json");
        const player = await response.json();

		await interaction.reply({content: player.emoji, ephemeral: true}); 
	},
};