const { SlashCommandBuilder } = require('discord.js');
const fs = require('node:fs');
const {google} = require("googleapis")

module.exports = {
    data: new SlashCommandBuilder().setName('move').setDescription('COST - 1AP, MOVES THE PLAYER UP, DOWN, LEFT, OR RIGHT').addStringOption((option) => option.setName('dir').setDescription('The direction to move').addChoices({name: 'UP', value: 'UP'}, {name: 'DOWN', value: 'DOWN'}, {name: 'LEFT', value: 'LEFT'}, {name: 'RIGHT', value: 'RIGHT'}).setRequired(true)),
    async execute(interaction) {
        const dir = interaction.options.getString('dir')
        const boardstate = JSON.parse(await fs.readFileSync('boardstate.json', 'utf8', (err, data) => {
            if (err) {
                console.error('Error reading file:', err);
                return;
            }
                //console.log('File contents:', data);
            }));

        const playerData = JSON.parse(await fs.readFileSync(`./${interaction.user.username.toString()}.json`, 'utf8', (err, data) => {
            if (err) {
                console.error('Error reading file:', err);
                return;
            }
                //console.log('File contents:', data);
            }));

        const auth = new google.auth.GoogleAuth({
            keyFile: "googleCreds.json", 
            scopes: "https://www.googleapis.com/auth/spreadsheets"
        });

        // Create client instance
        const client = await auth.getClient();

        // Instance of Google Sheets API
        const googleSheets = google.sheets({version: "v4", auth: client});

        // Get metadata about spreadsheet
        const spreadsheetId = "1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo";

        if (playerData.AP >= 1){
            if (dir == "UP" && (playerData.Y - 1) >= 0) {
                boardstate.values[playerData.Y][playerData.X] = "";
                playerData.Y--;
                playerData.AP--;
                boardstate.values[playerData.Y][playerData.X] = playerData.emoji;

                // Update boardstate
            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`boardstate.json`, JSON.stringify(boardstate));
            }
            catch (err) {
                console.log(err);
            }
            
            // Clear row(s) on spreadsheet
            await googleSheets.spreadsheets.values.clear({
                spreadsheetId, 
                range: "Game!A:O"
            })

            // Update the sheet
            await googleSheets.spreadsheets.values.update({
                auth,
                spreadsheetId,
                range: "Game!A:O",
                valueInputOption: "USER_ENTERED", 
                resource: boardstate.values
            })
                try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`${interaction.user.username.toString()}.json`, JSON.stringify(playerData));
                }
                catch (err) {
                    console.log(err);
                }
            }

            else if (dir == "DOWN" && (playerData.Y + 1) <= 14) {
                boardstate.values[playerData.Y][playerData.X] = "";
                playerData.Y++;
                playerData.AP--;
                boardstate.values[playerData.Y][playerData.X] = playerData.emoji;

                // Update boardstate
            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`boardstate.json`, JSON.stringify(boardstate));
            }
            catch (err) {
                console.log(err);
            }
            
            // Clear row(s) on spreadsheet
            await googleSheets.spreadsheets.values.clear({
                spreadsheetId, 
                range: "Game!A:O"
            })

            // Update the sheet
            await googleSheets.spreadsheets.values.update({
                auth,
                spreadsheetId,
                range: "Game!A:O",
                valueInputOption: "USER_ENTERED", 
                resource: boardstate.values
            })
                try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`${interaction.user.username.toString()}.json`, JSON.stringify(playerData));
                }
                catch (err) {
                    console.log(err);
                }
            }

            else if (dir == "LEFT" && (playerData.X - 1) >= 0) {
                boardstate.values[playerData.Y][playerData.X] = "";
                playerData.X--;
                playerData.AP--;
                boardstate.values[playerData.Y][playerData.X] = playerData.emoji;

                // Update boardstate
            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`boardstate.json`, JSON.stringify(boardstate));
            }
            catch (err) {
                console.log(err);
            }
            
            // Clear row(s) on spreadsheet
            await googleSheets.spreadsheets.values.clear({
                spreadsheetId, 
                range: "Game!A:O"
            })

            // Update the sheet
            await googleSheets.spreadsheets.values.update({
                auth,
                spreadsheetId,
                range: "Game!A:O",
                valueInputOption: "USER_ENTERED", 
                resource: boardstate.values
            })
                try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`${interaction.user.username.toString()}.json`, JSON.stringify(playerData));
                }
                catch (err) {
                    console.log(err);
                }
            }

            else if ((playerData.X + 1) <= 14){
                boardstate.values[playerData.Y][playerData.X] = "";
                playerData.X++;
                playerData.AP--;
                boardstate.values[playerData.Y][playerData.X] = playerData.emoji;

                // Update boardstate
            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`boardstate.json`, JSON.stringify(boardstate));
            }
            catch (err) {
                console.log(err);
            }
            
            // Clear row(s) on spreadsheet
            await googleSheets.spreadsheets.values.clear({
                spreadsheetId, 
                range: "Game!A:O"
            })

            // Update the sheet
            await googleSheets.spreadsheets.values.update({
                auth,
                spreadsheetId,
                range: "Game!A:O",
                valueInputOption: "USER_ENTERED", 
                resource: boardstate.values
            })
                try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`${interaction.user.username.toString()}.json`, JSON.stringify(playerData));
                }
                catch (err) {
                    console.log(err);
                }
            }

            await interaction.reply({content: 'Moved ' + interaction.user.username.toString() + " " + dir, flags: 64});
        }

        else {
            await interaction.reply({content: 'Did not move ' + interaction.user.username.toString() + ", you do not have enough AP", flags: 64});
        }
        
    },
};