const fs = require('fs');
const path = require('path');

function saveUsers(users) {
fs.writeFileSync(path.join(__dirname, '../data/user.json'), JSON.stringify(users, null, 2));
}

module.exports = { saveUsers };