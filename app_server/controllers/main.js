/* GET Homepage */
const index = (req, res) => {
  res.render('index', { title: "Travlr Getaways" });
};

// --- Export the function for use in routes ---
module.exports = {
  index
};