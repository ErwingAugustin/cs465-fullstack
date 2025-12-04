// Import the 'path' module if it's still needed, but 'fs' should be removed
const path = require('path'); 

// Define constants for the API call
const tripsEndpoint = 'http://localhost:3000/api/trips'; 
const options = { 
    method: 'GET', 
    headers: { 
        'Accept': 'application/json' 
    } 
}; 

// Comment out (or delete) file reading lines
// var fs = require('fs'); 
// const tripsPath = path.join(__dirname, '..', '..', 'data', 'trips.json');
// var trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

// Refactor the travel function to be asynchronous and use fetch
const travel = async (req, res) => {
    try {
        // 1. Fetch data from the API endpoint
        const apiResponse = await fetch(tripsEndpoint, options);
        
        // 2. Check for HTTP errors (e.g., 404, 500)
        if (!apiResponse.ok) {
            throw new Error(`API request failed with status ${apiResponse.status}`);
        }

        // 3. Parse the JSON response body
        const json = await apiResponse.json();

        // 4. Additional Error Handling (from step 6)
        if (!Array.isArray(json) || json.length === 0) {
            res.render('travel', {
                title: 'Travlr Getaways',
                error: 'No trips data available from API.'
            });
            return;
        }

        // 5. Render the view with data from the API
        res.render('travel', { 
            title: 'Travlr Getaways | Trips', 
            trips: json // Pass the JSON array to the Handlebars view
        });

    } catch (err) {
        // Catch network or parsing errors
        res.status(500).send(`Error fetching data: ${err.message}`);
    }
};

module.exports = {
    travel
};