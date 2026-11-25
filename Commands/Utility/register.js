const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('register').setDescription('Register the user for the game').addStringOption((option) => option.setName('emoji').setDescription('The emoji that will represent you in game').setRequired(true)),
	async execute(interaction) {
        const emoji = interaction.options.getString('emoji')
		// interaction.user is the object representing the User who ran the command
		// interaction.member is the GuildMember object, which represents the user in the specific guild

        //`This command was run by ${interaction.user.username}, registering with ${emoji}.`
		await interaction.reply({ content: `This command was run by ${interaction.user.username}, registering with ${emoji}.`, flags: MessageFlags.Ephemeral});
	}
};