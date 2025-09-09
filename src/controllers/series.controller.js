const series = require("../../datos/series.json");
const { serie } = require("../db/models/index");

const getSeries = async (req, res) => {
  const data = await serie.findAll({});
  res.status(200).json(data);
};

const getSeriesById = async (req, res) => {
  const id = req.params.idSerie;
  const record = await serie.findByPk(id);
  if (record) res.status(200).json(record);
  else
    res
      .status(404)
      .json({ mensaje: `La serie con id ${id} no se ha encontrado.` });
};

const addSerie = async (req, res) => {
  const data = req.body;

  const serieNew = {
    nombre: data.nombre,
    temporadas: data.temporadas,
    disponible: false,
    plataforma: data.plataforma,
  };

  const record = await serie.create(serieNew);

  res.status(201).json(record);
};

const deleteSerieById = async (req, res) => {
  const id = req.params.idSerie;
  const record = await serie.findByPk(id);
  if (record) {
    const seriesElimiada = await serie.destroy({
      where: { id },
    });
    res.status(200).json({ seriesElimiada });
  } else
    res
      .status(404)
      .json({ mensaje: `La serie con id ${id} no se ha encontrado.` });
};

module.exports = { getSeries, getSeriesById, addSerie, deleteSerieById };
