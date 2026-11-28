const fs = require('node:fs');
const {google} = require("googleapis")

const registeredPlayers = JSON.parse(fs.readFileSync('registeredPlayers.json', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
        //console.log('File contents:', data);
    }));

let timeSaver = true;
// Instance of Google Sheets API
const googleSheets = google.sheets({version: "v4", auth: client});

function iterate() {
    var date = new Date(); // Create a Date object to find out what time it is
    if(date.getHours() === 17 && date.getMinutes() === 0){ // Check the time
		console.log(date.getHours() + " " + date.getMinutes())
        registeredPlayers.day++

        try{
            //Write the file (MUST BE SYNC)
            fs.writeFileSync(`registeredPlayers.json`, JSON.stringify(registeredPlayers));
        }
        catch (err) {
            console.log(err);
        }

        for (let i = 0; i < registeredPlayers.players.length; i++) {
            const targetPlayerData = JSON.parse(fs.readFileSync(`./${registeredPlayers.players[i]}.json`, 'utf8', (err, data) => {
                if (err) {
                    console.error('Error reading file:', err);
                    return;
                }
                    //console.log('File contents:', data);
                }));

            targetPlayerData.AP++;
            console.log(registeredPlayers.players[i])

            try{
                //Write the file (MUST BE SYNC)
                fs.writeFileSync(`${registeredPlayers.players[i]}.json`, JSON.stringify(targetPlayerData));
            }
            catch (err) {
                console.log(err);
            }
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
    if (registeredPlayers.players.length > 1 && timeSaver != currentTime) {
        iterate()
    }
}