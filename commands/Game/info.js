import * as dc from 'discord.js'
import * as TTT from '../../TTTLib.js'

export const data = new dc.SlashCommandBuilder().setName('info').setDescription('Gives information about the player')
export async function execute(interaction) {
    const playerData = await TTT.readData(`./${interaction.user.username.toString()}.json`)

    const gameData = await TTT.readData(`gamedata.json`)

    const replyData = "Emoji: " + playerData.emoji + "\nHP: " + playerData.HP + "\nAP: " + playerData.AP + "\nRange: " + playerData.R + "\nX: " + (playerData.X + 1) + "\nY: " + (playerData.Y + 1) + "\n\nDay - " + gameData.day;

    TTT.reply(interaction, replyData, 64)
}