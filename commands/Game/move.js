import * as dc from 'discord.js'
import * as google from 'googleapis'
import * as TTT from '../../TTTLib.js'

export const data = new dc.SlashCommandBuilder().setName('move').setDescription('COST - 1AP, MOVES THE PLAYER UP, DOWN, LEFT, OR RIGHT').addStringOption((option) => option.setName('dir').setDescription('The direction to move').addChoices({name: 'UP', value: 'UP'}, {name: 'DOWN', value: 'DOWN'}, {name: 'LEFT', value: 'LEFT'}, {name: 'RIGHT', value: 'RIGHT'}).setRequired(true))
export async function execute(interaction) {
    const dir = interaction.options.getString('dir')
    const boardstate = await TTT.readData('boardstate.json')

    const playerData = await TTT.readData(`./${interaction.user.username.toString()}.json`)

    const auth = new google.Auth.GoogleAuth({
        keyFile: "googlecreds.json", 
        scopes: "https://www.googleapis.com/auth/spreadsheets"
    });

    // Get metadata about spreadsheet
    const spreadsheetId = "1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo";

    const playerPositions = await TTT.getPlayerPositions()

    if (playerData.AP >= 1){
        if (dir == "UP" && (playerData.Y - 1) >= 0 && !playerPositions.includes([playerData.Y - 1, playerData.X])) {
            boardstate.values[playerData.Y][playerData.X] = "";
            playerData.Y--;
            playerData.AP--;
            boardstate.values[playerData.Y][playerData.X] = playerData.emoji;

            // Update the sheet
            TTT.updBoard(auth, spreadsheetId, boardstate)

            // Update player data
            TTT.writeData(`${interaction.user.username.toString()}.json`, playerData)
        }

        else if (dir == "DOWN" && (playerData.Y + 1) <= 14) {
            boardstate.values[playerData.Y][playerData.X] = "";
            playerData.Y++;
            playerData.AP--;
            boardstate.values[playerData.Y][playerData.X] = playerData.emoji;

            // Update the sheet
            TTT.updBoard(auth, spreadsheetId, boardstate)

            // Update player data
            TTT.writeData(`${interaction.user.username.toString()}.json`, playerData)
        }

        else if (dir == "LEFT" && (playerData.X - 1) >= 0) {
            boardstate.values[playerData.Y][playerData.X] = "";
            playerData.X--;
            playerData.AP--;
            boardstate.values[playerData.Y][playerData.X] = playerData.emoji;

            // Update the sheet
            TTT.updBoard(auth, spreadsheetId, boardstate)

            // Update player data
            TTT.writeData(`${interaction.user.username.toString()}.json`, playerData)
        }

        else if ((playerData.X + 1) <= 14){
            boardstate.values[playerData.Y][playerData.X] = "";
            playerData.X++;
            playerData.AP--;
            boardstate.values[playerData.Y][playerData.X] = playerData.emoji;

            // Update the sheet
            TTT.updBoard(auth, spreadsheetId, boardstate)

            // Update player data
            TTT.writeData(`${interaction.user.username.toString()}.json`, playerData)
        }

        TTT.reply(interaction, 'Moved ' + interaction.user.username.toString() + " " + dir, 64)
    }

    else {
        TTT.reply(interaction, 'Did not move ' + interaction.user.username.toString() + ", you do not have enough AP", 64)
    }
}