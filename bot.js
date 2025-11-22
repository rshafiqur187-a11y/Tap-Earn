const { Telegraf } = require("telegraf");
const { BOT_TOKEN, ADMIN_ID } = require("./config");
const userController = require("./controllers/userController");
const adminController = require("./controllers/adminController");

const bot = new Telegraf(8259823902:AAFhmkOJeUGnOlB4yoYnKVpdMdoy06Sr6dc);

// User Commands
bot.start((ctx) => userController.start(ctx));
bot.command("earn", (ctx) => userController.earn(ctx));
bot.command("withdraw", (ctx) => {
    const parts = ctx.message.text.split(" ");
    const amount = parseInt(parts[1]);
    userController.withdraw(ctx, amount);
});

// Admin Commands
bot.command("requests", (ctx) => {
    if (ctx.from.id.toString() !== 8063090522) return ctx.reply("Not authorized");
    adminController.listRequests(ctx);
});

bot.launch();
console.log("Bot is running...");
