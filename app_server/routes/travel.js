// app_server/routes/travel.js

var express = require('express');
var router = express.Router();

// 1. Require the travel controller file
var controller = require('../controllers/travel');

/* GET travel page. */
// 2. Map the URL path '/travel' to the controller's travel function
router.get('/travel', controller.travel);

module.exports = router;