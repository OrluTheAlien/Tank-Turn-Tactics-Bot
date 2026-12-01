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
    data: new SlashCommandBuilder().setName('admingift').setDescription('(ADMIN ONLY) COST - 0, GIFTS SOMETHING TO THE PLAYER WITH THE SPECIFIED EMOJI').addIntegerOption((option) => option.setName('ap').setDescription('The amount of AP to gift').setRequired(true)).addIntegerOption((option) => option.setName('hp').setDescription('The amount of HP to gift').setRequired(true)).addStringOption((option) => option.setName('emoji').setDescription('The player to shoot').setRequired(true)),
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


            targetPlayerData.AP += inputAP;

            targetPlayerData.HP += inputHP;

            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`${targetPlayer}.json`, JSON.stringify(targetPlayerData));
            }
            catch (err) {
                console.log(err);
            }

            await client.users.fetch(await client.users.fetch(targetPlayerData.ID)).then((user) => {
                user.send(`You have recieved a gift from the dead!\nHP: ${targetPlayerData.HP -= inputHP} -> ${targetPlayerData.HP += inputHP}\nAP: ${targetPlayerData.AP -= inputAP} -> ${targetPlayerData.AP += inputAP}`);
            });

            await interaction.reply({content: `The dead have given a gift to ${targetPlayer}!`, flags: 64});
        }
    }
