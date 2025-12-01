// app_server/controllers/travel.js

var fs = require('fs');
const path = require('path'); 

// FIX: Only go up ONE level (..) to reach the 'app_server' folder,
// then go down into the 'data' folder.
const tripsPath = path.join(__dirname, '..', 'data', 'trips.json'); 
// Load the data using the absolute path 
var trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8')); 

/* GET travel page and render with trip data */
const travel = (req, res) => {
    // 4. Pass the loaded 'trips' data to your Handlebars view
    res.render('travel', { 
        title: "Travlr Getaways | Trips",
        trips: trips // Pass the trips array to the template
    });
};

// --- Export the function for use in routes ---
module.exports = {
  travel
};