const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips'); // path to your controllers

// List all trips
router
    .route('/trips')
    .get(tripsController.tripsList);

// Get a single trip by tripCode parameter
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode);

module.exports = router;