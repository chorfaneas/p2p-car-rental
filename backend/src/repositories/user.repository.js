const { User } = require("../models");

class UserRepository {
  async create(data) {
    return User.create(data);
  }

  async findAll() {
    return User.findAll();
  }

  async findById(id) {
    return User.findByPk(id);
  }

  async findByEmail(email) {
    return User.scope("withPassword").findOne({ where: { email } });
  }

  async update(id, data) {
    const updateData = {};
    if (data.name !== undefined) updateData.name = data.name;
    if (data.email !== undefined) updateData.email = data.email;
    if (data.password !== undefined) updateData.password = data.password;
    if (data.age !== undefined) updateData.age = data.age;
    if (data.drivingExperienceYears !== undefined) updateData.drivingExperienceYears = data.drivingExperienceYears;

    await User.update(updateData, { where: { id } });
    return this.findById(id);
  }

  async delete(id) {
    return User.destroy({ where: { id } });
  }
}

module.exports = new UserRepository();