import * as dc from 'discord.js';
import * as fs from 'node:fs'
import { google } from 'googleapis'

const gameData = await readData('./gamedata.json')

const auth = new google.auth.GoogleAuth({
    keyFile: "googlecreds.json", 
    scopes: "https://www.googleapis.com/auth/spreadsheets"
});

// Create client instance
const client = await auth.getClient();

 // Instance of Google Sheets API
const googleSheets = google.sheets({version: "v4", auth: client})

/** 
 * Checks if (checkX, checkY) is within a circle of radius radius centered at (centerX, centerY). If checkLOS is true, it will check line of sight 
 * @param {integer} centerX 
 * @param {integer} centerY 
 * @param {integer} checkX 
 * @param {integer} checkY
 * @param {integer} radius  
 * @param {boolean} checkLOS 
 * */ 
export function checkRange(centerX, centerY, checkX, checkY, radius) {
    let dx = centerX - checkX,
        dy = centerY - checkY;

    let distance = Math.sqrt(dx*dx + dy*dy);
    let inside = distance <= radius
    let checkPositions = []

    if (inside && !gameData.obstaclePos.includes([checkY, checkX])) {
        for (let x = 0; x < Math.abs(dx); x += 0.1) {
            let slope = dy / dx
            //console.log(checkX + ", " + checkY)
            //console.log(slope)

            let calcX = Math.floor(checkX + x)
            let calcY = Math.floor(slope * x + checkY)

            // Draw the line from the check to player, return coordinates in array
            for (let i = 0; i < checkPositions.length; i++) {
                if (!(checkPositions[i] == [calcX, calcY])) {
                    checkPositions.push([calcX, calcY])
                }
            }
        }

        // If there's a obstacle in the way, it's blocked
        console.log(checkPositions)
        for (let i = 0; i < checkPositions.length; i++) {
            if (gameData.obstaclePos.includes(checkPositions[i])) {
                inside = false
            }
        }
    }

    else {
        inside = false
    }

    return inside
}

/**
 * Reads JSON data from id (USE AWAIT)
 * @param {string} id 
 */
export async function readData(id) {
    return JSON.parse(await fs.readFileSync(id, 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading file:', err);
            return;
        }
        //console.log('File contents:', data);
        }));
}

/**
 * Writes JSON data to id
 * @param {string} id 
 * @param {JSON} data 
 */
export async function writeData(id, data) {
    try{
        //Write the file (MUST BE SYNC)
        fs.writeFileSync(id, JSON.stringify(data));
    }
    catch (err) {
        console.log(err);
    }
}

/**
 * Replies to the command input
 * @param {string} content 
 * @param {integer} flags 
 */
export async function reply(interaction, content, flags) {
    await interaction.reply({content: content, flags: flags});
}

/**
 * Send a message to id from client
 * @param {string} content 
 * @param {Client} client 
 * @param {integer} id 
 */
export async function send(content, client, id) {
    await client.users.fetch(await client.users.fetch(id)).then((user) => {
        user.send(content);
    });
}

/**
 * Update the board on google sheets
 * @param {auth} auth 
 * @param {id} spreadsheetId 
 * @param {any} data 
 */
export async function updBoard(auth, spreadsheetId, data) {
    // Update boardstate data
    writeData(`boardstate.json`, data)

    // Clear row(s) on spreadsheet
    await googleSheets.spreadsheets.values.clear({
        spreadsheetId, 
        range: "Game!A:O"
    })

    // Update the sheet
    await googleSheets.spreadsheets.values.update({
        auth,
        spreadsheetId,
        range: "Game!A:O",
        valueInputOption: "USER_ENTERED", 
        resource: data
    })
}

/**
 * Returns the id of target
 * @param {any} interaction 
 * @param {emoji} target 
 * @returns 
 */
export async function getId(interaction, target) {
    let player = null

    for (let i = 0; i < gameData.emojis.length; i++) {
        if (gameData.emojis[i] == target) {
            player = gameData.players[i]
        }
    }

    if (player == null) {
        await interaction.reply({content: `No player is registered with ${target}`, flags: 64});
        throw new Error("404: targetPlayer does not exist");
    }

    console.log(player)

    return player
}

/**
 * Gets all player positions
 * @returns Array
 */
export async function getPlayerPositions() {
    let positions = []

    for (let i = 0; i < gameData.players.length; i++) {
        let playerData = await readData(`./${gameData.players[i]}.json`)

        positions.push([playerData.Y, playerData.X])
    }

    return positions
}