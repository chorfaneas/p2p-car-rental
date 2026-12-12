const sequelize = require("../config/database");

const User = require("./User");
const Car = require("./Car");
const Rental = require("./Rental");
const Payment = require("./Payment");
const Review = require("./Review");

// USER - CAR
User.hasMany(Car, { foreignKey: "UserId" });
Car.belongsTo(User, { foreignKey: "UserId", onDelete: "SET NULL", onUpdate: "CASCADE" });

// USER - RENTAL
User.hasMany(Rental);

Rental.belongsTo(User, {
  foreignKey: {
    name: "UserId",
    allowNull: false
  },
  onDelete: "RESTRICT",
  onUpdate: "CASCADE"
});

// CAR - RENTAL
Car.hasMany(Rental);

Rental.belongsTo(Car, {
  foreignKey: {
    name: "CarId",
    allowNull: false
  },
  onDelete: "RESTRICT",
  onUpdate: "CASCADE"
});

Rental.hasOne(Payment);
Payment.belongsTo(Rental);

User.hasMany(Review);
Review.belongsTo(User);

Car.hasMany(Review);
Review.belongsTo(Car);

module.exports = {
  sequelize,
  User,
  Car,
  Rental,
  Payment,
  Review,
};