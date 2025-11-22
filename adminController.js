const withdrawModel = require("../models/withdrawModel");

module.exports = {
    listRequests: (ctx) => {
        const requests = withdrawModel.getAll();
        if (requests.length === 0) return ctx.reply("No withdraw requests yet.");
        let msg = "Withdraw Requests:\n\n";
        requests.forEach((r, i) => {
            msg += `${i+1}. User ID: ${r.userId}, Amount: ${r.amount}, Status: ${r.status}\n`;
        });
        ctx.reply(msg);
    }
};
