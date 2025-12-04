const mongoose = require('mongoose');
const Trip = mongoose.model('trips'); // Assumes travlr.js defines the 'trips' model

// Controller to retrieve a list of all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});
        
        // Error handling for empty result
        if (!trips || trips.length === 0) {
            return res.status(404).json({ "message": "No trips found" });
        }

        // Return the list of trips as JSON
        res.status(200).json(trips);

    } catch (err) {
        // Handle database errors
        res.status(500).json({ "error": err.message });
    }
};

// Controller to retrieve a single trip by code
const tripsFindByCode = async (req, res) => {
    try {
        const tripCode = req.params.tripCode; // Get parameter from route
        
        const trip = await Trip.find({ 'code': tripCode });

        if (!trip || trip.length === 0) {
            return res.status(404).json({ "message": "Trip not found" });
        }

        res.status(200).json(trip);

    } catch (err) {
        res.status(500).json({ "error": err.message });
    }
};

// Export both controllers
module.exports = {
    tripsList,
    tripsFindByCode
};