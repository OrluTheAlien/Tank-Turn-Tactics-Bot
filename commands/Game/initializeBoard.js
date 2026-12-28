import * as dc from 'discord.js'
import { google } from 'googleapis'
import * as TTT from '../../TTTLib.js'

export const data = new dc.SlashCommandBuilder().setName('initboard').setDescription('Randomizes cover on the board (Also clears boardstate)')
export async function execute(interaction) {
    const boardState = await TTT.readData('boardstate.json')
    const gameData = await TTT.readData('gamedata.json')

    let boardList = ""
    const obstacleChance = 0.1

    const auth = new google.auth.GoogleAuth({
                keyFile: "googlecreds.json", 
                scopes: "https://www.googleapis.com/auth/spreadsheets"
            });

    const spreadsheetId = "1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo";

    gameData.obstaclePos = []

    boardList += "```\n"
    for (let y = 0; y < boardState.values.length; y++) {
        for (let x = 0; x < boardState.values.length; x++) {
            let randomNum = Math.random()
            if (randomNum <= obstacleChance) {
                boardState.values[y][x] = "🪨"
                boardList += " 🪨"
                gameData.obstaclePos.push([y,x])
            }

            else {
                boardState.values[y][x] = ""
                boardList += " X "
            }
        }
        boardList += "\n"
    }
    
    TTT.writeData('gamedata.json', gameData)
    TTT.updBoard(auth, spreadsheetId, boardState)
    TTT.reply(interaction, boardList + '\n\nBoard randomized\n```', 64)
}