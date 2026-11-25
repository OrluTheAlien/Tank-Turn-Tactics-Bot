const { SlashCommandBuilder, MessageFlags } = require('discord.js');
const fs = require('node:fs');

module.exports = {
	data: new SlashCommandBuilder().setName('register').setDescription('Register the user for the game').addStringOption((option) => option.setName('emoji').setDescription('The emoji that will represent you in game').setRequired(true)),
	async execute(interaction) {
        const emoji = interaction.options.getString('emoji')
        const playerData = {
            emoji: `${emoji}`,
            HP: 3,
            AP: 0,
            POS: null
        };
        const content = JSON.stringify(playerData);

		// interaction.user is the object representing the User who ran the command
		// interaction.member is the GuildMember object, which represents the user in the specific guild
        try{
            fs.writeFileSync(`./${interaction.user.username.toString()}.json`, content);
        }
        catch (err) {
            console.log(err);
        }

        //const player = await fetch(`${interaction.user.username}.json`)
        
		await interaction.reply({ content: `This command was run by ${interaction.user.username}, registering with ${emoji}.`, ephemeral: true})
	}
};