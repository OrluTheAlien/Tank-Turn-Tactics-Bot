import * as dc from 'discord.js'
import * as TTT from '../../TTTLib.js'


export const data = new dc.SlashCommandBuilder().setName('heal').setDescription('COST - 4AP, GIVES YOU 1 HP')
export async function execute(interaction) {
    const playerData = TTT.readData(`./${interaction.user.username.toString()}.json`)

    if (playerData.AP >= 4) {
        playerData.HP++;
        playerData.AP -= 4;

        TTT.writeData(`./${interaction.user.username.toString()}.json`, playerData)

        TTT.reply(interaction, `${interaction.user.username}'s range was increased from ${(playerData.HP - 1)} to ${playerData.HP}`, 64)
    }

    else {
        TTT.reply(interaction, "Did not increase " + interaction.user.username.toString() + "'s HP , you do not have enough AP", 64)
    }
}