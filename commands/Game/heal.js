const { SlashCommandBuilder } = require('discord.js');
const fs = require('node:fs');
const {google} = require("googleapis")

module.exports = {
    data: new SlashCommandBuilder().setName('heal').setDescription('COST - 4AP, GIVES YOU 1 HP'),
    async execute(interaction) {
        const playerData = JSON.parse(await fs.readFileSync(`./${interaction.user.username.toString()}.json`, 'utf8', (err, data) => {
            if (err) {
                console.error('Error reading file:', err);
                return;
            }
                //console.log('File contents:', data);
            }));

        if (playerData.AP >= 4) {
            playerData.HP++;
            playerData.AP -= 4;

            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`./${interaction.user.username.toString()}.json`, JSON.stringify(playerData));
            }
            catch (err) {
                console.log(err);
            }

            await interaction.reply({content: `${interaction.user.username}'s range was increased from ${(playerData.HP - 1)} to ${playerData.HP}`, flags: 64});
        }

        else {
            await interaction.reply({content: 'Did not increase ' + interaction.user.username.toString() + "'s HP , you do not have enough AP", flags: 64});
        }
        
    },
};