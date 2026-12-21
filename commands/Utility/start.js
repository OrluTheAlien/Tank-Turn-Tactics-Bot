import * as dc from 'discord.js'
import { exec } from 'node:child_process'

export const data = new dc.SlashCommandBuilder().setName('start').setDescription('Starts the game iterating.')
export async function execute(interaction) {
	// interaction.guild is the object representing the Guild in which the command was run
	await interaction.reply({content: `May the odds be ever in your favour`, flags: 64});
	exec("node iterate.js")
}