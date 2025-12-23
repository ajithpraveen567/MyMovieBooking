const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");
const Show = require("./Show");
const Seat = require("./Seat");

const Booking = sequelize.define("Booking", {
  totalAmount: DataTypes.FLOAT,
  paymentStatus: {
    type: DataTypes.ENUM("PENDING", "SUCCESS"),
    defaultValue: "PENDING"
  }
});

User.hasMany(Booking);
Booking.belongsTo(User);

Show.hasMany(Booking);
Booking.belongsTo(Show);

Seat.hasOne(Booking);
Booking.belongsTo(Seat);

module.exports = Booking;
