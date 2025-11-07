const express = require("express");
const router = express.Router();
const homeCtrl = require("../controllers/homeCtrl");
const db = require("../database");

router.get("/", homeCtrl);
router.post("/create", async (req, res) => {
  await db.query(
    `INSERT INTO profiles (full_name, email) VALUES('${req.body.full_name}', '${req.body.email}')`
  ); // svaki put pravi novu konekciju(moze i bolje od toga)
  res.redirect("/");
});
router.get("/change/:id", async (req, res) => {
  const sqlQuery = "SELECT active FROM profiles WHERE id = ?";
  const userId = req.params.id;
  try {
    const [rows, fields] = await db.query(sqlQuery, [userId]); // daj mi tog korisnika da vidim jel on aktivan ili ne pa da mu to promenim u suprotno

    if (rows.length === 0) {
      console.log(`Korisnik sa ID ${userId} nije pronađen.`);
      return res.status(404).send("Korisnik nije pronađen");
    }
    const isActive = rows[0].active;
    if (isActive === 1) {
      console.log(`Korisnik ${userId} je aktivan.`);
      // Možete ovde nastaviti sa logikom za DEAKTIVACIJU
    } else {
      console.log(`Korisnik ${userId} nije aktivan.`);
      // Možete ovde nastaviti sa logikom za AKTIVACIJU
    }
    res.redirect("/");
  } catch (error) {
    console.error("Greška pri dohvatanju korisnika:", error);
    res.status(500).send("Greška na serveru");
  }
});

module.exports = router;
