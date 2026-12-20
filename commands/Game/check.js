import { SlashCommandBuilder } from 'discord.js'
import * as fs from 'node:fs'
import * as TTT from '../../TTTLib.js'


    export const data =  new SlashCommandBuilder().setName('check').setDescription('Check what players would be within your range at (X, Y)').addIntegerOption((option) => option.setName('x').setDescription('The X to check (1 is to A)').setMaxValue(15).setRequired(true)).addIntegerOption((option) => option.setName('y').setDescription('The Y to check (1 is 1)').setMaxValue(15).setRequired(true))
    export async function execute(interaction) {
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

        for (let y = 0; y <= 14; y++) {
            for (let x = 0; x <= 14; x++) {
                console.log(TTT.checkRange(inputX - 1, inputY - 1, x, y, playerData.R, true))
                if (func.checkRange(inputX - 1, inputY - 1, x, y, playerData.R, true)) {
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
    }