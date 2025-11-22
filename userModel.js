let users = [];

module.exports = {
    getUser: (id) => users.find(u => u.id === id),
    addUser: (id, username) => {
        let user = users.find(u => u.id === id);
        if (!user) {
            user = { id, username, balance: 0 };
            users.push(user);
        }
        return user;
    },
    addBalance: (id, amount) => {
        const user = users.find(u => u.id === id);
        if (user) user.balance += amount;
        return user;
    }
};
