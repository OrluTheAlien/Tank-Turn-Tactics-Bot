const { SlashCommandBuilder } = require('discord.js');
const fs = require('node:fs');
const {google} = require("googleapis")

module.exports = {
    data: new SlashCommandBuilder().setName('expand').setDescription('COST - 2AP, EXPANDS YOUR RANGE BY 1 TILE'),
    async execute(interaction) {
        const playerData = JSON.parse(await fs.readFileSync(`./${interaction.user.username.toString()}.json`, 'utf8', (err, data) => {
            if (err) {
                console.error('Error reading file:', err);
                return;
            }
                //console.log('File contents:', data);
            }));

        if (playerData.AP >= 2) {
            playerData.R++;
            playerData.AP -= 2;

            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`./${interaction.user.username.toString()}.json`, JSON.stringify(playerData));
            }
            catch (err) {
                console.log(err);
            }

            await interaction.reply({content: `${interaction.user.username}'s range was increased from ${(playerData.R - 1)} to ${playerData.R}`, flags: 64});
        }

        else {
            await interaction.reply({content: 'Did not increase ' + interaction.user.username.toString() + "'s range , you do not have enough AP", flags: 64});
        }
        
    },
};