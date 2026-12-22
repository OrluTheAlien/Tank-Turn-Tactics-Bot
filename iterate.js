import * as config from './config.json' with { type: 'json' }
import * as dc from 'discord.js'
import * as TTT from './TTTLib.js'

const gameData = TTT.readData('gamedata.json')

let timeSaver = true;
// Instance of Google Sheets API

const client = new dc.Client({
    intents: [dc.GatewayIntentBits.Guilds]
});

client.login(config.token);

async function iterate() {
    var date = new Date(); // Create a Date object to find out what time it is
    if(date.getHours() === 17 && date.getMinutes() === 0){ // Check the time
		console.log(date.getHours() + " " + date.getMinutes())
        // Iterate the day
        gameData.day++

        TTT.writeData(`gameData.json`, gameData)

        // Increase everyone's AP
        for (let i = 0; i < gameData.players.length; i++) {
            const targetPlayerData = TTT.readData(`./${gameData.players[i]}.json`)

            targetPlayerData.AP++;
            console.log(gameData.players[i])

            TTT.writeData(`${gameData.players[i]}.json`, targetPlayerData)
        }


        try {
            // Replace with your actual Channel ID
            // General: 1574602987836547156
            // Dev Testing: 1583944643614089276
            const channel = await client.channels.fetch('1583944643614089276');
            // Make a bunch of different messages this could be? "YOUR STEP IS LIGHTER THAN EVER, +1 AP"
            await channel.send('@everyone AP HAS BEEN GIVEN');

        } catch (error) {
            console.error('Could not send message:', error);
        }
            
	}
    else {
        console.log(date.getHours() + " " + date.getMinutes())
    }

    timeSaver = date.getHours() + " " + date.getMinutes()
}

iterate()

while (true) {
    var date = new Date(); // Create a Date object to find out what time it is
    currentTime = date.getHours() + " " + date.getMinutes()
    if (gameData.players.length > 1 && timeSaver != currentTime) {
        iterate()
    }
}