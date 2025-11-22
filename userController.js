const userModel = require("../models/userModel");
const withdrawModel = require("../models/withdrawModel");
const { CURRENCY, ADMIN_ID } = require("../config");

module.exports = {
    start: (ctx) => {
        userModel.addUser(ctx.from.id, ctx.from.username);
        ctx.reply(`Welcome! Your balance: 0 ${CURRENCY}. Tap /earn to earn more.`);
    },
    earn: (ctx) => {
        const amount = Math.floor(Math.random() * 5) + 1; // 1-5 USD
        const user = userModel.addBalance(ctx.from.id, amount);
        ctx.reply(`You earned ${amount} ${CURRENCY}! Your balance: ${user.balance} ${CURRENCY}`);
    },
    withdraw: (ctx, amount) => {
        const user = userModel.getUser(ctx.from.id);
        if (!user || user.balance < amount) return ctx.reply("Insufficient balance");
        withdrawModel.addRequest(ctx.from.id, amount);
        ctx.reply(`Withdrawal request of ${amount} ${CURRENCY} sent to admin.`);
        ctx.telegram.sendMessage(ADMIN_ID, `New withdraw request from @${ctx.from.username}: ${amount} ${CURRENCY}`);
    }
};
