const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM("ADMIN", "USER"), defaultValue: "USER" },
  age: { type: DataTypes.INTEGER, allowNull: true },
  drivingExperienceYears: { type: DataTypes.INTEGER, allowNull: true },
}, {
  // Queries (including users joined into rentals) leave out the password hash by default;
  // login asks for it explicitly with User.scope("withPassword").
  defaultScope: { attributes: { exclude: ["password"] } },
  scopes: { withPassword: { attributes: { include: ["password"] } } },
});

// Never send the password hash in API responses, e.g. the instance returned by create().
User.prototype.toJSON = function () {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

module.exports = User;