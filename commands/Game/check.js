const { SlashCommandBuilder } = require('discord.js');
const fs = require('node:fs');

function inside_circle(centerX, centerY, checkX, checkY, radius) {
    let dx = centerX - checkX,
        dy = centerY - checkY;

    distance = Math.sqrt(dx*dx + dy*dy);
    return distance <= radius;
}

module.exports = {
    data: new SlashCommandBuilder().setName('check').setDescription('Check what players would be within your range at (X, Y)').addIntegerOption((option) => option.setName('x').setDescription('The X to check (1 is to A)').setMaxValue(15).setRequired(true)).addIntegerOption((option) => option.setName('y').setDescription('The Y to check (1 is 1)').setMaxValue(15).setRequired(true)),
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

        const inputX = interaction.options.getInteger('x')
        const inputY = interaction.options.getInteger('y')

        let inRange = []

        for (let y = 0; y < 15; y++) {
            for (let x = 0; x < 15; x++) {
                if (inside_circle(inputX + 1, inputY + 1, x, y, playerData.R) && x < 15 && x >= 0 && y < 15 && y >= 0) {
                    // return tile (x, y)
                    if (boardstate.values[y][x] != "") {
                        inRange.push(boardstate.values[y][x])
                    }
                }
            }
        }

        if (inRange.length > 0) {
            await interaction.reply({content: inRange.toString() + " would be in range", flags: 64});
        }
        else {
            await interaction.reply({content: "No players are in range at " + inputX + " " + inputY, flags: 64});
        }
        
    },
};