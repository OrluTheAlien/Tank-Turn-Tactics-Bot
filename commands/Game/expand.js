import * as dc from 'discord.js'
import * as TTT from '../../TTTLib.js'

export const data = new dc.SlashCommandBuilder().setName('expand').setDescription('COST - 2AP, EXPANDS YOUR RANGE BY 1 TILE')
export async function execute(interaction) {
    const playerData = await TTT.readData(`./${interaction.user.username.toString()}.json`)

    if (playerData.AP >= 2 && playerData.R <= 6) {
        playerData.R++;
        playerData.AP -= 2;

        TTT.writeData(`./${interaction.user.username.toString()}.json`, playerData)

        TTT.reply(interaction, `${interaction.user.username}'s range was increased from ${(playerData.R - 1)} to ${playerData.R}`, 64)
    }

    else if (playerData.R <= 6) {
        TTT.reply(interaction, 'Did not increase ' + interaction.user.username.toString() + "'s range , you are at max range", 64)
    }

    else {
        TTT.reply(interaction, 'Did not increase ' + interaction.user.username.toString() + "'s range , you do not have enough AP", 64)
    }
}