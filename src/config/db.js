const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "movie_booking",
  "root",
  "root", // change if needed
  {
    host: "localhost",
    dialect: "mysql",
    logging: false
  }
);

module.exports = sequelize;
