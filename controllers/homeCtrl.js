const db = require("../database");

const homeCtrl = async (req, res) => {
  const [data, meta] = await db.query("SELECT * FROM profiles");
  res.render("index", { data });
};

module.exports = homeCtrl;
