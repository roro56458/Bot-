const Discord = require("discord.js")
const intents = new Discord.IntentsBitField(3276799)
const bot = new Discord.Client({intents})
const loadCommands = require("./Loaders/loadCommands")
const loadEvents = require("./Loaders/loadEvents")
require('dotenv').config();
/////////////////////////////////////////////////////////////////////////////////////

bot.commands = new Discord.Collection()
bot.color = "#2268b1";

/////////////////////////////////////////////////////////////////////////////////////

bot.login(process.env.BOT_TOKEN);

/////////////////////////////////////////////////////////////////////////////////////

process.on('unhandledRejection', error => {
    if (error.name === "DiscordAPIError[10062]") return;
    else console.error('Unhandled promise rejection:', error);
});

/////////////////////////////////////////////////////////////////////////////////////

loadCommands(bot)
loadEvents(bot)

/////////////////////////////////////////////////////////////////////////////////////

console.log("Le main.js a était chargé avec succès !")