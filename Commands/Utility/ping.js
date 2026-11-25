const { SlashCommandBuilder } = require('discord.js');

client.on(Events.InteractionCreate, async (interaction) => {
	if (!interaction.isChatInputCommand()) return;

	if (interaction.commandName === 'ping') {
		await interaction.reply('Pong!'); 
		await interaction.reply({ content: 'Secret Pong!', flags: MessageFlags.Ephemeral }); 
	}
});