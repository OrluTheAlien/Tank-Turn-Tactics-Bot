import * as dc from 'discord.js'
import * as TTT from '../../TTTLib.js'

export const data = new dc.SlashCommandBuilder().setName('players').setDescription('List the players registered, and their emojis')
export async function execute(interaction) {

    const gameData = await TTT.readData('gamedata.json')

    let playerlist = "**Registered players:**\n\n"

    for (let i = 0; i < gameData.emojis.length; i++) {
        playerlist = playerlist + `${gameData.players[i]}: ${gameData.emojis[i]}\n`
    }

    TTT.reply(interaction, playerlist, 64)
}