const { SlashCommandBuilder } = require('discord.js');
const fs = require('node:fs');


module.exports = {
	data: new SlashCommandBuilder().setName('ping').setDescription('Does whatever simple thing I need it to...'),
	async execute(interaction) {
        const file = "./" + interaction.user.username + ".json";
		//await JSON.parse(
		const data = await fs.readFileSync(file, 'utf8', (err, data) => {
  			if (err) {
    			console.error('Error reading file:', err);
    			return;
  			}
  				console.log('File contents:', data);
			});
		
		const player = JSON.parse(data);

		console.log(data);

		await interaction.reply({content: player.emoji, flags: 64}); 
	},
};