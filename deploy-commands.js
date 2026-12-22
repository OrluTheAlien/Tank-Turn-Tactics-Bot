console.log("Working...")
import * as dc from 'discord.js'
import * as fs from 'node:fs'
import * as path from 'node:path'
import * as url from 'node:url'
import * as TTT from './TTTLib.js'

const config = await TTT.readData("./config.json")

const commands = [];

// Grab all the command folders from the commands directory
const foldersPath = url.pathToFileURL(path.join(import.meta.dirname, 'commands'));
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
	// Grab all the command files from the commands directory
	const commandsPath = url.pathToFileURL('./commands/' + folder);
	const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));
	// Grab the SlashCommandBuilder#toJSON() output of each command's data for deployment
	for (const file of commandFiles) {
		console.log('./commands/' + folder + '/' + file)
		const filePath = url.pathToFileURL('./commands/' + folder + '/' + file);
		const command = await import(filePath);
		
		if ('data' in command && 'execute' in command) {
			commands.push(command.data.toJSON());
		} else {
			console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
		}
	}
}

// Construct and prepare an instance of the REST module
const rest = new dc.REST().setToken(config.token);


// and deploy your commands!
(async () => {
	try {
		console.log(`Started refreshing ${commands.length} application (/) commands.`);

		// The put method is used to fully refresh all commands in the guild with the current set
		const data = await rest.put(dc.Routes.applicationGuildCommands(config.clientId, config.guildId), { body: commands });

		console.log(`Successfully reloaded ${data.length} application (/) commands.`);
	} catch (error) {
		// And of course, make sure you catch and log any errors!
		console.error(error);
	}
})();