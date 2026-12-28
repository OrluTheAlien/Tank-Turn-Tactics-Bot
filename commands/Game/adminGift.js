import * as dc from 'discord.js'
import * as TTT from '../../TTTLib.js'

const config = await TTT.readData("./config.json")

export const data = new dc.SlashCommandBuilder().setName('admingift').setDescription('(ADMIN ONLY) COST - 0, GIFTS SOMETHING TO THE PLAYER WITH THE SPECIFIED EMOJI').addIntegerOption((option) => option.setName('ap').setDescription('The amount of AP to gift').setRequired(true)).addIntegerOption((option) => option.setName('hp').setDescription('The amount of HP to gift').setRequired(true)).addStringOption((option) => option.setName('emoji').setDescription('The player to shoot').setRequired(true))
export async function execute(interaction) {
    const target = interaction.options.getString('emoji')
    const inputAP = interaction.options.getInteger('ap')
    const inputHP = interaction.options.getInteger('hp')
    let targetPlayer = null;
    const client = new dc.Client({intents: [dc.GatewayIntentBits.Guilds]});

    await client.login(config.token)
    
    targetPlayer = await TTT.getId(interaction, target)

    const targetPlayerData = await TTT.readData(`./${targetPlayer}.json`)

    // Update player data
    targetPlayerData.AP += inputAP;
    targetPlayerData.HP += inputHP;
    TTT.writeData(`${targetPlayer}.json`, targetPlayerData)

    // Reply to everyone
    TTT.send(`You have recieved a gift from the dead!\nHP: ${targetPlayerData.HP -= inputHP} -> ${targetPlayerData.HP += inputHP}\nAP: ${targetPlayerData.AP -= inputAP} -> ${targetPlayerData.AP += inputAP}`, client, targetPlayerData.ID)
    TTT.reply(interaction, `The dead have given a gift to ${targetPlayer}!`, 64)
}