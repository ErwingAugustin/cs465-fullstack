// app_server/routes/index.js

const express = require('express');
const router = express.Router();

// 1. Require the controller file you just edited (main.js)
const mainController = require('../controllers/main'); 

/* GET home page */
// 2. Map the URL path '/' to your custom controller function
router.get('/', mainController.index);

module.exports = router;
