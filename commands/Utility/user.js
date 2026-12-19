const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('user').setDescription('Provides information about the user.'),
	async execute(interaction) {
		// interaction.user is the object representing the User who ran the command
		// interaction.member is the GuildMember object, which represents the user in the specific guild
		await interaction.reply(
			`           __..--''''---....___   _..._    __\n
			 /// //_.-'     -/";  '        ''<._  ''.''_ '. / // / "
			 ///_.-' _..--.'_    \     Wrong command  '( ) ) // //
			 / (_..-' // (< _     ;_..__               ; '' / ///
 			 / // // //  '-._,_)' // / ''--...____..-' /// / //
 			 // 
 `,
		);
	},
};