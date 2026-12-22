import * as dc from 'discord.js'
import * as google from 'googleapis'
import * as TTT from '../../TTTLib.js'


	export const data = new dc.SlashCommandBuilder().setName('register').setDescription('Register the user for the game').addStringOption((option) => option.setName('emoji').setDescription('The emoji that will represent you in game').setMaxLength(2).setRequired(true))
	export async function execute(interaction) {

        const emoji = interaction.options.getString('emoji')
        const randomY = Math.floor(Math.random() * 14)
        const randomX = Math.floor(Math.random() * 14)
        const playerData = {
            emoji: `${emoji}`,
            HP: 3,
            AP: 0,
            R: 2,
            Y: randomX,
            X: randomY,
            ID: interaction.user.id
        };

        const content = JSON.stringify(playerData);
        const auth = new google.auth.GoogleAuth({
            keyFile: "googlecreds.json", 
            scopes: "https://www.googleapis.com/auth/spreadsheets"
        });

        // Get metadata about spreadsheet
        const spreadsheetId = "1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo";

        const boardstate = await TTT.readData('boardstate.json')

        const gameData = await TTT.readData('gamedata.json')

        if (!gameData.players.includes(interaction.user.username)) {
      
            // Update the boardstate
            boardstate.values[randomX][randomY] = emoji;
            gameData.players[gameData.players.length] = interaction.user.username;
            gameData.emojis[gameData.emojis.length] = emoji;

            TTT.writeData(`gamedata.json`, gameData)

            TTT.writeData(`./${interaction.user.username.toString()}.json`, content)

            TTT.updBoard(auth, spreadsheetId, boardstate)
            
            TTT.reply(interaction, `You have now registered with ${emoji}`, 64)
        }

        else {
            TTT.reply(interaction, `${interaction.user.username} has already registered, please contact admin if you'd like to register again`, 64)
        }
	}
