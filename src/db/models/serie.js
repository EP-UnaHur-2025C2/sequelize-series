"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class serie extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  serie.init(
    {
      nombre: DataTypes.STRING,
      temporadas: DataTypes.NUMBER,
      disponible: DataTypes.BOOLEAN,
      plataforma: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "serie",
      timestamps: false,
    }
  );
  return serie;
};
