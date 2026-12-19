const { SlashCommandBuilder } = require('discord.js');
const fs = require('node:fs');
const {google} = require("googleapis")

module.exports = {
	data: new SlashCommandBuilder().setName('register').setDescription('Register the user for the game').addStringOption((option) => option.setName('emoji').setDescription('The emoji that will represent you in game').setMaxLength(2).setRequired(true)),
	async execute(interaction) {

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

        // Create client instance
        const client = await auth.getClient();

        // Instance of Google Sheets API
        const googleSheets = google.sheets({version: "v4", auth: client});

        // Get metadata about spreadsheet
        const spreadsheetId = "1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo";

        //const getRows = await googleSheets.spreadsheets.values.get({
        //    auth, 
        //    spreadsheetId, 
        //    range: "Game", 
        //})

        //console.log(getRows.data);

        const boardstate = JSON.parse(await fs.readFileSync('boardstate.json', 'utf8', (err, data) => {
                    if (err) {
                        console.error('Error reading file:', err);
                        return;
                    }
                        //console.log('File contents:', data);
                    }));

        const registeredPlayers = JSON.parse(await fs.readFileSync('registeredplayers.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return;
        }
            //console.log('File contents:', data);
        }));

        if (!registeredPlayers.players.includes(interaction.user.username)) {
            // Clear row(s) on spreadsheet
            await googleSheets.spreadsheets.values.clear({
                spreadsheetId, 
                range: "Game!A:O"
            })

            
            // Update the boardstate
            boardstate.values[randomX][randomY] = emoji;
            registeredPlayers.players[registeredPlayers.players.length] = interaction.user.username;
            registeredPlayers.emojis[registeredPlayers.emojis.length] = emoji;

            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`boardstate.json`, JSON.stringify(boardstate));
            }
            catch (err) {
                console.log(err);
            }

            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`registeredplayers.json`, JSON.stringify(registeredPlayers));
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

            // interaction.user is the object representing the User who ran the command
            // interaction.member is the GuildMember object, which represents the user in the specific guild
            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`./${interaction.user.username.toString()}.json`, content);
            }
            catch (err) {
                console.log(err);
            }
            
            await interaction.reply({ content: `${interaction.user.username} is now registered with ${emoji}`, flags: 64})
        }

        else {
            await interaction.reply({ content: `${interaction.user.username} has already registered, please contact admin if you'd like to register again`, flags: 64})
        }
	}
};