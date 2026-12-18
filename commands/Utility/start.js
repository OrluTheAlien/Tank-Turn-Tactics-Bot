const { SlashCommandBuilder } = require('discord.js');
const { exec } = require('node:child_process');
const fs = require('node:fs');

module.exports = {
	data: new SlashCommandBuilder().setName('start').setDescription('Starts the game iterating.'),
	async execute(interaction) {
		// interaction.guild is the object representing the Guild in which the command was run
		await interaction.reply({content: `May the odds be ever in your favour`, flags: 64});
        //exec("node iterate.js")
	},
};