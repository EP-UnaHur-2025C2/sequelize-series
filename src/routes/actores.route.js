const { Router } = require("express");

const route = Router();

route.get("/", (req, res) => {
  res.status(200).json({ messaje: "Aca irian los actores" });
});

module.exports = route;
