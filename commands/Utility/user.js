import * as dc from 'discord.js'


export const data = new dc.SlashCommandBuilder().setName('user').setDescription('Provides information about the user.')
export async function execute(interaction) {
	// interaction.user is the object representing the User who ran the command
	// interaction.member is the GuildMember object, which represents the user in the specific guild
	await interaction.reply( "``` \n" +
" /\\_/\\ \n" +
"( o.o ) Wrong command \n" +
" > ^ < \n" +
"```",
	);
}