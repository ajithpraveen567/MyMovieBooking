const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Show = require("./Show");

const Seat = sequelize.define("Seat", {
  seatNumber: DataTypes.STRING,
  status: {
    type: DataTypes.ENUM("AVAILABLE", "BOOKED"),
    defaultValue: "AVAILABLE"
  }
});

Show.hasMany(Seat);
Seat.belongsTo(Show);

module.exports = Seat;
