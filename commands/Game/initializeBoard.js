import * as dc from 'discord.js'
import * as TTT from '../../TTTLib.js'

export const data = new dc.SlashCommandBuilder().setName('initboard').setDescription('Randomizes cover on the board (Also clears boardstate)')
export async function execute(interaction) {
    TTT.reply(interaction, 'https://docs.google.com/spreadsheets/d/1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo/edit?usp=sharing', 64)
}