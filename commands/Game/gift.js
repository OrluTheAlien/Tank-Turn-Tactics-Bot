import * as fs from 'node:fs'
import * as dc from 'discord.js'
import * as google from 'googleapis'
import * as TTT from '../../TTTLib.js'

const config = TTT.readData('./config.json')

    export const data = new dc.SlashCommandBuilder().setName('gift').setDescription('COST - XAP, XHP, GIFTS SOMETHING TO THE PLAYER WITH THE SPECIFIED EMOJI\n*You **CAN** die from this*').addIntegerOption((option) => option.setName('ap').setDescription('The amount of AP to gift').setRequired(true)).addIntegerOption((option) => option.setName('hp').setDescription('The amount of HP to gift').setRequired(true)).addStringOption((option) => option.setName('emoji').setDescription('The player to gift').setRequired(true))
    export async function execute(interaction) {
        const playerData = await TTT.readData(`./${interaction.user.username.toString()}.json`)

        const boardstate = await TTT.readData('boardstate.json')
        
        const gameData = await TTT.readData('gamedata.json')

        const target = interaction.options.getString('emoji')
        const inputAP = interaction.options.getInteger('ap')
        const inputHP = interaction.options.getInteger('hp')
        let targetPlayer = null;
        let index = null;
        const client = new dc.Client({intents: [GatewayIntentBits.Guilds]});

        const auth = new google.auth.GoogleAuth({
            keyFile: "googlecreds.json", 
            scopes: "https://www.googleapis.com/auth/spreadsheets"
        });

        // Get metadata about spreadsheet
        const spreadsheetId = "1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo";

        await client.login(config.token)
        
        targetPlayer = await TTT.getId(target)
        
        const targetPlayerData = await TTT.readData(`./${targetPlayer}.json`)

        if (TTT.checkRange(playerData.X, playerData.Y, targetPlayerData.X, targetPlayerData.Y, playerData.R, true) && playerData.AP >= inputAP && playerData.HP >= inputHP) {
            playerData.AP -= inputAP;
            targetPlayerData.AP += inputAP;

            playerData.HP -= inputHP;
            targetPlayerData.HP += inputHP;

            TTT.writeData(`${interaction.user.username.toString()}.json`, playerData)

            TTT.writeData(`${targetPlayer}.json`, targetPlayerData)

            TTT.send(`You have recieved a gift from ${interaction.user.username}!\nHP: ${targetPlayerData.HP -= inputHP} -> ${targetPlayerData.HP += inputHP}\nAP: ${targetPlayerData.AP -= inputAP} -> ${targetPlayerData.AP += inputAP}`, client, targetPlayerData.ID)

            TTT.reply(interaction, `You gave a gift to ${targetPlayer}!`, 64)

            // If they kill themself
            if (playerData.HP <= 0) {
                boardstate.values[playerData.Y][playerData.X] = "";
                fs.unlinkSync(`${interaction.user.username}.json`);

                // Find dead player index
                for (let i = 0; i < gameData.emojis.length; i++) {
                    if (gameData.emojis[i] == playerData.emoji) {
                        index = i;
                    }
                }

                // Rip them out
                gameData.emojis.splice(index, 1);
                gameData.players.splice(index, 1);

                TTT.writeData(`boardstate.json`)
    
                TTT.writeData(`gamedata.json`)
    
                TTT.updBoard(auth, spreadsheetId, boardstate)

                // FIX THISSSS
                if (gameData.players.length + 1 == 2) {
                    await interaction.followUp({content: `${interaction.user.username} has died. ${interaction.user.username} placed ${gameData.players.length + 1}nd`});
                }

                else if (gameData.players.length + 1 == 3) {
                    await interaction.followUp({content: `${interaction.user.username} has died. ${interaction.user.username} placed ${gameData.players.length + 1}rd`});
                }

                else {
                    await interaction.followUp({content: `${interaction.user.username} has died. ${interaction.user.username} placed ${gameData.players.length + 1}th`});
                }
            }
        }

        else {
            TTT.reply(interaction, `${targetPlayer} is out of range`, 64)
        }
    }