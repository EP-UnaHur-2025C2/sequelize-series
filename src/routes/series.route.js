const { Router } = require("express");
const {
  getSeries,
  getSeriesById,
  addSerie,
  deleteSerieById,
} = require("../controllers/series.controller");

const route = Router();

route.get("/", getSeries);

route.get("/:idSerie", getSeriesById);

route.post("/", addSerie);

route.delete("/:idSerie", deleteSerieById);

module.exports = route;
