exports.isAdmin = (u) => u?.role === 'admin';
exports.isUesr1 = (u) => u?.role === 'user1';
exports.isUesr2 = (u) => u?.role === 'user2';