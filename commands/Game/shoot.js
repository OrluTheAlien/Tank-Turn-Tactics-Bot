import * as fs from 'node:fs'
import * as dc from 'discord.js'
import * as google from 'googleapis'
import * as TTT from '../../TTTLib.js'

const config = await TTT.readData('./config.json')

export const data = new dc.SlashCommandBuilder().setName('shoot').setDescription('COST - 1AP, SHOOTS THE PLAYER WITH THE SPECIFIED EMOJI').addStringOption((option) => option.setName('emoji').setDescription('The player to shoot').setRequired(true))
export async function execute(interaction) {
    const playerData = await TTT.readData(`./${interaction.user.username.toString()}.json`)

    const boardstate = await TTT.readData('boardstate.json')
    
    const gameData = await TTT.readData('gamedata.json')

    const target = interaction.options.getString('emoji')
    const client = new dc.Client({intents: [dc.GatewayIntentBits.Guilds]});

    const auth = new google.auth.GoogleAuth({
        keyFile: "googlecreds.json", 
        scopes: "https://www.googleapis.com/auth/spreadsheets"
    });

    // Get metadata about spreadsheet
    const spreadsheetId = "1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo";

    await client.login(config.token)
    
    targetPlayer = await TTT.getId(target).player
    
    const targetPlayerData = await TTT.readData(`./${targetPlayer}.json`)

    if (TTT.checkRange(playerData.X, playerData.Y, targetPlayerData.X, targetPlayerData.Y, playerData.R, true) && playerData.AP > 0) {
        playerData.AP--;
        targetPlayerData.HP--;

        TTT.writeData(`${interaction.user.username.toString()}.json`, playerData)

        TTT.writeData(`${targetPlayer}.json`, targetPlayerData)

        TTT.send(`You have been shot! HP: ${targetPlayerData.HP + 1} -> ${targetPlayerData.HP}`)

        TTT.reply(interaction, `You shot ${targetPlayer}!`, 64)

        if (targetPlayerData.HP == 0) {
            if (gameData.players.length == 2) {
                await interaction.followUp({content: `${targetPlayer} was killed by ${interaction.user.username}. ${targetPlayer} placed ${gameData.players.length}nd`});
            }

            else if (gameData.players.length == 3) {
                await interaction.followUp({content: `${targetPlayer} was killed by ${interaction.user.username}. ${targetPlayer} placed ${gameData.players.length}rd`});
            }

            else {
                await interaction.followUp({content: `${targetPlayer} was killed by ${interaction.user.username}. ${targetPlayer} placed ${gameData.players.length}th`});
            }

            boardstate.values[targetPlayerData.Y][targetPlayerData.X] = "";
            fs.unlinkSync(`${targetPlayer}.json`);
            gameData.emojis.splice(index, 1);
            gameData.players.splice(index, 1);

            TTT.updBoard(auth, spreadsheetId, boardstate)

            TTT.writeData(`gamedata.json`, gameData)
        }
    }

    else {
        TTT.reply(interaction, `${targetPlayer} is out of range`, 64)
    }
}