const { Car } = require("../models");

class CarRepository {
  async create(data) {
    return Car.create(data);
  }

  async findAll() {
    return Car.findAll();
  }

  async findById(id) {
    return Car.findByPk(id);
  }

  async update(id, data) {
    await Car.update(data, { where: { id } });
    return this.findById(id);
  }

  async delete(id) {
    return Car.destroy({ where: { id } });
  }
}

module.exports = new CarRepository();