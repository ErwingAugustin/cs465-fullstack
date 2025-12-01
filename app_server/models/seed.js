// app_server/models/seed.js

// 1. Bring in the DB connection and the Trip schema
const mongoose = require('mongoose');
require('./db');
const Trip = require('./travlr');

// 2. Read seed data from json file
var fs = require('fs');
const path = require('path');
// Adjust the path to correctly point to data/trips.json from the models folder
const tripsPath = path.join(__dirname, '..', 'data', 'trips.json');
var trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

// 3. Define the function to delete existing records, then insert seed data
const seedDB = async () => {
    try {
        await Trip.deleteMany({});
        console.log('Existing trips deleted.');
        
        await Trip.insertMany(trips);
        console.log(`${trips.length} trips successfully seeded into MongoDB.`);

    } catch (err) {
        console.error('Error during seeding:', err);
    }
};

// 4. Close the MongoDB connection and execute the script
seedDB().then(async () => {
    await mongoose.connection.close();
    console.log('Mongoose connection closed. Seeding complete.');
    process.exit(0);
});