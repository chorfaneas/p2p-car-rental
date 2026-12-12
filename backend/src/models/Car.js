const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Car = sequelize.define("Car", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  brand: { type: DataTypes.STRING, allowNull: false },
  model: { type: DataTypes.STRING, allowNull: false },
  year: { type: DataTypes.INTEGER, allowNull: false },
  pricePerDay: { type: DataTypes.FLOAT, allowNull: false },
  available: { type: DataTypes.BOOLEAN, defaultValue: true },
  latitude: {type:DataTypes.FLOAT, defaultValue: true },
  longitude: {type: DataTypes.FLOAT, defaultValue: true },
  UserId: { type: DataTypes.INTEGER, allowNull: true },
  imageData: { type: DataTypes.TEXT('long'), allowNull: true },
});

module.exports = Car;