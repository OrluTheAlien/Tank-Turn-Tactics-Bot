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
    data: new SlashCommandBuilder().setName('gift').setDescription('COST - XAP, XHP, GIFTS SOMETHING TO THE PLAYER WITH THE SPECIFIED EMOJI\n*You **CAN** die from this*').addIntegerOption((option) => option.setName('ap').setDescription('The amount of AP to gift').setRequired(true)).addIntegerOption((option) => option.setName('hp').setDescription('The amount of HP to gift').setRequired(true)).addStringOption((option) => option.setName('emoji').setDescription('The player to shoot').setRequired(true)),
    async execute(interaction) {
        const playerData = JSON.parse(await fs.readFileSync(`./${interaction.user.username.toString()}.json`, 'utf8', (err, data) => {
            if (err) {
                console.error('Error reading file:', err);
                return;
            }
                //console.log('File contents:', data);
            }));

        const boardstate = JSON.parse(await fs.readFileSync('boardstate.json', 'utf8', (err, data) => {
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
        const inputAP = interaction.options.getInteger('ap')
        const inputHP = interaction.options.getInteger('hp')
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


        if (inside_circle(playerData.X, playerData.Y, targetPlayerData.X, targetPlayerData.Y, playerData.R) && playerData.AP >= inputAP && playerData.HP >= inputHP) {
            playerData.AP -= inputAP;
            targetPlayerData.AP += inputAP;

            playerData.HP -= inputHP;
            targetPlayerData.HP += inputHP;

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

            await client.users.fetch(await client.users.fetch(targetPlayerData.ID)).then((user) => {
                user.send(`You have recieved a gift from ${interaction.user.username}!\nHP: ${targetPlayerData.HP -= inputHP} -> ${targetPlayerData.HP += inputHP}\nAP: ${targetPlayerData.AP -= inputAP} -> ${targetPlayerData.AP += inputAP}`);
            });

            await interaction.reply({content: `You gave a gift to ${targetPlayer}!`, flags: 64});

            if (playerData.HP <= 0) {
                boardstate.values[playerData.Y][playerData.X] = "";
                fs.unlinkSync(`${interaction.user.username}.json`);

                for (let i = 0; i < registeredPlayers.emojis.length; i++) {
                    if (registeredPlayers.emojis[i] == playerData.emoji) {
                        index = i;
                    }
                }
                registeredPlayers.emojis.splice(index, 1);
                registeredPlayers.players.splice(index, 1);

                try{
                    //Write the file (MUST BE SYNC)
                    fs.writeFileSync(`boardstate.json`, JSON.stringify(boardstate));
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
                    range: "Game!A:O",
                    valueInputOption: "USER_ENTERED", 
                    resource: boardstate
                })

                if (registeredPlayers.players.length + 1 == 2) {
                    await interaction.followUp({content: `${interaction.user.username} has died. ${interaction.user.username} placed ${registeredPlayers.players.length + 1}nd`});
                }

                else if (registeredPlayers.players.length + 1 == 3) {
                    await interaction.followUp({content: `${interaction.user.username} has died. ${interaction.user.username} placed ${registeredPlayers.players.length + 1}rd`});
                }

                else {
                    await interaction.followUp({content: `${interaction.user.username} has died. ${interaction.user.username} placed ${registeredPlayers.players.length + 1}th`});
                }
            }
        }

        else {
            await interaction.reply({content: `${targetPlayer} is out of range`, flags: 64});
        }
    },
};