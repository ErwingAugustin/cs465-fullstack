// Require necessary modules
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// Import 'hbs' (Handlebars) to register partials
var hbs = require('hbs'); // ADDED: Import Handlebars library for partials registration
// Connect to DB and register models/schema
require('./app_api/models/db');
// Require the router files. Note the updated 'app_server/routes' path.
// The error you are seeing means your application is still looking for the OLD path './routes/index'.
// Please ensure this file is SAVED and the server is RESTARTED.
var indexRouter = require('./app_server/routes/index');
var usersRouter = require('./app_server/routes/users');
var travelRouter = require('./app_server/routes/travel'); 
// Create variable for API routes
var apiRouter = require('./app_api/routes/index');

var app = express();

// View engine setup
// Set the views directory to app_server/views
app.set('views', path.join(__dirname, 'app_server', 'views')); 
app.set('view engine', 'hbs');

// Register the partials directory so Handlebars can find header.hbs and footer.hbs
hbs.registerPartials(path.join(__dirname, 'app_server', 'views/partials')); 

// Middleware setup
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Router registration
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/travel', travelRouter); 
// Wire-up API routes
app.use('/api', apiRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
