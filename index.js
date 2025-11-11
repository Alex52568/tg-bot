const TelegramApi = require('node-telegram-bot-api')

const token = '8391628315:AAGmEd37Bww6QsEyDQ7FDaoC3zrFBHYdGhE'

const bot = new TelegramApi(token, {polling: true})

const gameOptions = {
    reply_markup: JSON.stringify({
        inline_keyboard:  [
            [{text: `1`, callback_data: `1`}]
        ]
    })
}

const start = () => {
bot.setMyCommands( [
    {command: `/start`, description: `приветствие`},
    {command: `/table`, description: `таблица`},
])


bot.on('message', async msg => {
    const text = msg.text;
    const chatId = msg.chat.id;

    if(text === `/start`) {
       await bot.sendMessage(chatId, `Здравия желаю!`)
       return bot.sendSticker(chatId, `https://cdn2.combot.org/spottyanimated/webp/5xf09f918b.webp`)
    }
    if(text === `/table`) {
        return bot.sendMessage(chatId, `Таблица`, gameOptions)
    }
    await bot.sendMessage(chatId, `ЧО?`)
})

bot.on('callback_query', msg => {
    const data = msg.data;
    const chatId = msg.message.chat.id;

    bot.sendMessage(chatId, `Yes ${data}`)
})
}
start ()