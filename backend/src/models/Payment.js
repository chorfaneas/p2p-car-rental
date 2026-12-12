const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Payment = sequelize.define("Payment", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  amount: { type: DataTypes.FLOAT, allowNull: false },
  method: { type: DataTypes.STRING, allowNull: false },
  status: {
    type: DataTypes.ENUM("PENDING", "PAID", "FAILED"),
    defaultValue: "PENDING",
  },
});

module.exports = Payment;