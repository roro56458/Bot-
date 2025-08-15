const Discord = require ("discord.js")
const { Configuration, OpenAIApi } = require("openai");
require('dotenv').config();

module.exports = async(bot, message) => {

    if(message.channel.id === process.env.MSG_CHANNEL_ID) {
        const configuration = new Configuration({
            apiKey: (process.env.API_KEY),
        });

        const openai = new OpenAIApi(configuration);
        try {
            if (message.author.bot) return;
            await message.channel.sendTyping()
            const response = await openai.createCompletion({
                model: "text-davinci-003",
                prompt: `${message.content}`,
                temperature: 0.9,
                max_tokens: 1000,
            });

            if (response.data.choices[0].text.trim() !== '') {
                message.reply(`${response.data.choices[0].text}`);
            }
            return;
        } catch (e) {
            console.log(e)
        }
    }
}