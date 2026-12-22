import * as dc from 'discord.js'
import * as TTT from '../../TTTLib.js'

export const data = new dc.SlashCommandBuilder().setName('board').setDescription('Replies with the board sheet')
export async function execute(interaction) {
    TTT.reply(interaction, 'https://docs.google.com/spreadsheets/d/1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo/edit?usp=sharing', 64)
}