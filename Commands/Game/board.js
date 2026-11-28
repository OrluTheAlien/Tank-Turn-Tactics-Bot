const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('board').setDescription('Replies with the board sheet'),
    async execute(interaction) {
        await interaction.reply({content: 'https://docs.google.com/spreadsheets/d/1j0YMeNDa-cIdd4QWIDdeCcgYQZvBzmm2-oU_MQJCcyo/edit?usp=sharing', flags: 64});
    },
};