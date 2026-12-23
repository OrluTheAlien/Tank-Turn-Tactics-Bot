import * as dc from 'discord.js'
import * as TTT from '../../TTTLib.js'

export const data = new dc.SlashCommandBuilder().setName('board').setDescription('Replies with the board sheet')
export async function execute(interaction) {
    const boardState = await TTT.readData('boardstate.json')
    const playerData = await TTT.readData(`./${interaction.user.username.toString()}.json`)
    let boardList = ""

    for (let y = 0; y < boardState.values.length; y++) {
        for (let x = 0; x < boardState.values.length; x++) {
            if (boardState.values[y][x] == '') {
                if (TTT.checkRange(playerData.X, playerData.Y, x, y, playerData.R, false)) {
                    boardList += " **S** "
                }
                else {
                    boardList += " X "
                }
            }

            else {
                boardList += boardState.values[y][x]
            }
        }
        boardList += "\n"
    }
    

    TTT.reply(interaction, boardList + '\n\nhttps://docs.google.com/spreadsheets/d/1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo/edit?usp=sharing', 64)
}