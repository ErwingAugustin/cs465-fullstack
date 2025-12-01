// app_server/routes/travel.js

var express = require('express');
var router = express.Router();

// 1. Require the travel controller file
var controller = require('../controllers/travel');

/* GET travel page. */
// 2. FIX: The path must be '/' because app.js already specifies the '/travel' prefix.
router.get('/', controller.travel);

module.exports = router;