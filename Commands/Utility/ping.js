const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('ping').setDescription('Replies with Pong!'),
	async execute(interaction) {
        const player = await fetch("./" + interaction.user.username + ".json")

		await interaction.reply({ content: player.emoji.toString(), ephemeral: true }); 
	},
};