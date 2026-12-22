import * as dc from 'discord.js'
import * as TTT from '../../TTTLib.js'


export const data = new dc.SlashCommandBuilder().setName('check').setDescription('Check what players would be within your range at (X, Y)').addIntegerOption((option) => option.setName('x').setDescription('The X to check (1 is to A)').setMaxValue(15).setRequired(true)).addIntegerOption((option) => option.setName('y').setDescription('The Y to check (1 is 1)').setMaxValue(15).setRequired(true))
export async function execute(interaction) {
    const playerData = await TTT.readData(`./${interaction.user.username.toString()}.json`)
    const boardstate = await TTT.readData('boardstate.json')

    const inputX = interaction.options.getInteger('x')
    const inputY = interaction.options.getInteger('y')

    let inRange = []

    for (let y = 0; y <= 14; y++) {
        for (let x = 0; x <= 14; x++) {
            if (TTT.checkRange(inputX - 1, inputY - 1, x, y, playerData.R, true)) {
                // return tile (x, y)
                if (boardstate.values[y][x] != "") {
                    inRange.push(boardstate.values[y][x])
                }
            }
        }
    }

    if (inRange.length > 0) {
        TTT.reply(interaction, inRange.toString() + " would be in range", 64)
    }
    else {
        TTT.reply(interaction, "No players are in range at " + inputX + " " + inputY)
    }
}