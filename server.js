const express = require("express");
const mysql2 = require("mysql2");
const routes = require("./routes");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static(__dirname + "/node_modules/bootstrap/dist"));
app.use(express.static(__dirname + "/public"));

app.use("/", routes);

app.listen(3000, () => {
  console.log("Server running on PORT 3000");
});
