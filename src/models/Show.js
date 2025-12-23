const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Movie = require("./Movie");

const Show = sequelize.define("Show", {
  showTime: DataTypes.DATE,
  screen: DataTypes.STRING
});

Movie.hasMany(Show);
Show.belongsTo(Movie);

module.exports = Show;
