const { SlashCommandBuilder, User } = require('discord.js');
const fs = require('node:fs');
const { token } = require('../../config.json');
const { Client, GatewayIntentBits } = require('discord.js');
const {google} = require("googleapis")

function inside_circle(centerX, centerY, checkX, checkY, radius) {
    let dx = centerX - checkX,
        dy = centerY - checkY;

    distance = Math.sqrt(dx*dx + dy*dy);
    return distance <= radius;
}

module.exports = {
    data: new SlashCommandBuilder().setName('shoot').setDescription('COST - 1AP, SHOOTS THE PLAYER WITH THE SPECIFIED EMOJI').addStringOption((option) => option.setName('emoji').setDescription('The player to shoot').setRequired(true)),
    async execute(interaction) {
        const playerData = JSON.parse(await fs.readFileSync(`./${interaction.user.username.toString()}.json`, 'utf8', (err, data) => {
            if (err) {
                console.error('Error reading file:', err);
                return;
            }
                //console.log('File contents:', data);
            }));

        const boardState = JSON.parse(await fs.readFileSync('boardState.json', 'utf8', (err, data) => {
            if (err) {
                console.error('Error reading file:', err);
                return;
            }
                //console.log('File contents:', data);
            }));
        
        const registeredPlayers = JSON.parse(await fs.readFileSync('registeredPlayers.json', 'utf8', (err, data) => {
            if (err) {
                console.error('Error reading file:', err);
                return;
            }
                //console.log('File contents:', data);
            }));

        const target = interaction.options.getString('emoji')
        let targetPlayer = null;
        let index = null;
        const client = new Client({intents: [GatewayIntentBits.Guilds]});

        const auth = new google.auth.GoogleAuth({
            keyFile: "googleCreds.json", 
            scopes: "https://www.googleapis.com/auth/spreadsheets"
        });

        // Create client instance
        const googleClient = await auth.getClient();

        // Instance of Google Sheets API
        const googleSheets = google.sheets({version: "v4", auth: client});

        // Get metadata about spreadsheet
        const spreadsheetId = "1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo";

        await client.login(token)
        
        for (let i = 0; i < registeredPlayers.emojis.length; i++) {
            if (registeredPlayers.emojis[i] == target) {
                targetPlayer = registeredPlayers.players[i]
                index = i;
            }
        }

        if (targetPlayer == null) {
            await interaction.reply({content: `No player is registered with ${target}`, flags: 64});
            throw new Error("404: targetPlayer does not exist");
        }
        
        const targetPlayerData = JSON.parse(await fs.readFileSync(`./${targetPlayer}.json`, 'utf8', (err, data) => {
            if (err) {
                console.error('Error reading file:', err);
                return;
            }
                //console.log('File contents:', data);
            }));


        if (inside_circle(playerData.X, playerData.Y, targetPlayerData.X, targetPlayerData.Y, playerData.R) && playerData.AP > 0) {
            playerData.AP--;
            targetPlayerData.HP--;

            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`${interaction.user.username.toString()}.json`, JSON.stringify(playerData));
            }
            catch (err) {
                console.log(err);
            }

            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`${targetPlayer}.json`, JSON.stringify(targetPlayerData));
            }
            catch (err) {
                console.log(err);
            }

            //user.send(`You have been shot! HP: ${targetPlayerData.HP + 1} -> ${targetPlayerData.HP}`)

            await client.users.fetch(await client.users.fetch(targetPlayerData.ID)).then((user) => {
                user.send(`You have been shot! HP: ${targetPlayerData.HP + 1} -> ${targetPlayerData.HP}`);
            });

            await interaction.reply({content: `You shot ${targetPlayer}!`, flags: 64});

            if (targetPlayerData.HP == 0) {
                if (registeredPlayers.players.length == 2) {
                    await interaction.followUp({content: `${targetPlayer} was killed by ${interaction.user.username}. ${targetPlayer} placed ${registeredPlayers.players.length}nd`});
                }

                else if (registeredPlayers.players.length == 3) {
                    await interaction.followUp({content: `${targetPlayer} was killed by ${interaction.user.username}. ${targetPlayer} placed ${registeredPlayers.players.length}rd`});
                }

                else {
                    await interaction.followUp({content: `${targetPlayer} was killed by ${interaction.user.username}. ${targetPlayer} placed ${registeredPlayers.players.length}th`});
                }

                boardState.values[targetPlayerData.Y][targetPlayerData.X] = "";
                fs.unlinkSync(`${targetPlayer}.json`);
                registeredPlayers.emojis.splice(index, 1);
                registeredPlayers.players.splice(index, 1);

                try{
                    //Write the file (MUST BE SYNC)
                    fs.writeFileSync(`boardstate.json`, JSON.stringify(boardState));
                }
                catch (err) {
                    console.log(err);
                }
    
                try{
                    //Write the file (MUST BE SYNC)
                    fs.writeFileSync(`registeredPlayers.json`, JSON.stringify(registeredPlayers));
                }
                catch (err) {
                    console.log(err);
                }
    
                // Update the sheet
                await googleSheets.spreadsheets.values.update({
                    auth,
                    spreadsheetId,
                    range: "Day0!A:O",
                    valueInputOption: "USER_ENTERED", 
                    resource: boardState
                })
            }
        }

        else {
            await interaction.reply({content: `${targetPlayer} is out of range`, flags: 64});
        }
    },
};