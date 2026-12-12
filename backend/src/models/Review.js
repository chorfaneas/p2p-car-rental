const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Review = sequelize.define("Review", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  comment: { type: DataTypes.TEXT, allowNull: false },
  rating: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
  UserId: { type: DataTypes.INTEGER, allowNull: false },
  CarId: { type: DataTypes.INTEGER, allowNull: false }
});

module.exports = Review;