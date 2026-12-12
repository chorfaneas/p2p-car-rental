const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Rental = sequelize.define("Rental", {
  id: { 
    type: DataTypes.INTEGER, 
    autoIncrement: true, 
    primaryKey: true 
  },

  startDate: { 
    type: DataTypes.DATEONLY, 
    allowNull: false 
  },

  endDate: { 
    type: DataTypes.DATEONLY, 
    allowNull: false 
  },

  totalPrice: { 
    type: DataTypes.FLOAT, 
    allowNull: false 
  },

  status: {
    type: DataTypes.ENUM(
      "PENDING",
      "APPROVED",
      "REJECTED",
      "ONGOING",
      "COMPLETED",
      "CANCELLED"
    ),
    defaultValue: "PENDING"
  },

  UserId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  CarId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }

});

module.exports = Rental;