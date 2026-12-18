
const fs = require('fs');
const path = require('path');

// Location of our permanent JSON database
const databasePath = path.join(__dirname, 'data.json');

// Create an empty database if it doesn't exist
function initializeDatabase() {
    if (!fs.existsSync(databasePath)) {
        const initialData = {
            animals: [],
            applications: []
        };

        fs.writeFileSync(
            databasePath,
            JSON.stringify(initialData, null, 2)
        );
    }
}

// Read all database records
function readDatabase() {
    initializeDatabase();

    const data = fs.readFileSync(databasePath, 'utf8');
    return JSON.parse(data);
}

// Save updated records permanently
function writeDatabase(data) {
    fs.writeFileSync(
        databasePath,
        JSON.stringify(data, null, 2)
    );
}

module.exports = {
    initializeDatabase,
    readDatabase,
    writeDatabase
};
