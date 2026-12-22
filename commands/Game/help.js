import * as dc from 'discord.js'
import * as TTT from '../../TTTLib.js'

	export const data = new dc.SlashCommandBuilder().setName('help').setDescription('List all commands and what they do')
	export async function execute(interaction) {
		TTT.reply(interaction, `/board: Replies with the board sheet\n/check {x} {y}: Check what players would be within your range at (X, Y)\n/info: Gives information about the player\n/players: List the players registered, and their emojis\n/register {emoji}: Register the user for the game\n/help: Shows this menu\n\n/move {direction}: COST - 1AP, MOVES THE PLAYER UP, DOWN, LEFT, OR RIGHT\n/shoot {emoji}: COST - 1AP, SHOOTS THE PLAYER WITH THE SPECIFIED EMOJI\n/expand: COST - 2AP, EXPANDS YOUR RANGE BY 1 TILE\n/heal: COST - 4AP, GIVES YOU 1 HP\n/gift {num (AP)} {num (HP)} {emoji}: COST - XAP, XHP, GIFTS SOMETHING TO THE PLAYER WITH THE SPECIFIED EMOJI\n*You **CAN** die from this*`, 64)
	}