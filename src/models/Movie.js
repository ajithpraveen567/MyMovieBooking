const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Movie = sequelize.define("Movie", {
  title: DataTypes.STRING,
  language: DataTypes.STRING,
  duration: DataTypes.INTEGER,
  posterUrl: DataTypes.STRING
});

module.exports = Movie;
