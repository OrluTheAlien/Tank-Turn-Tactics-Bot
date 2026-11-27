const { SlashCommandBuilder } = require('discord.js');
const fs = require('node:fs');

function inside_circle(centerX, centerY, checkX, checkY, radius) {
    let dx = centerX - checkX,
        dy = centerY - checkY;

    distance = Math.sqrt(dx*dx + dy*dy);
    return distance <= radius;
}

module.exports = {
    data: new SlashCommandBuilder().setName('check').setDescription('Check what players would be within your range at (X, Y)').addIntegerOption((option) => option.setName('x').setDescription('The X to check (0 is to the left)').setMaxValue(14).setRequired(true)).addIntegerOption((option) => option.setName('y').setDescription('The Y to check (0 is up)').setMaxValue(14).setRequired(true)),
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

        const inputX = interaction.options.getInteger('x')
        const inputY = interaction.options.getInteger('y')

        let inRange = []

        for (let y = 0; y < 15; y++) {
            for (let x = 0; x < 15; x++) {
                if (inside_circle(inputX, inputY, x, y, playerData.R) && x < 15 && x >= 0 && y < 15 && y >= 0) {
                    // return tile (x, y)
                    if (boardState.values[y][x] != "") {
                        inRange.push(boardState.values[y][x])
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