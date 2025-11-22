let withdrawRequests = [];

module.exports = {
    addRequest: (userId, amount) => {
        const request = { userId, amount, status: "pending", date: new Date() };
        withdrawRequests.push(request);
        return request;
    },
    getAll: () => withdrawRequests,
    approveRequest: (index) => {
        if (withdrawRequests[index]) withdrawRequests[index].status = "approved";
    },
    rejectRequest: (index) => {
        if (withdrawRequests[index]) withdrawRequests[index].status = "rejected";
    }
};
