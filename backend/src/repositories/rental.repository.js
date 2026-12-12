const { Rental, User, Car } = require("../models");

class RentalRepository {

  async create(data) {
    return Rental.create(data);
  }

  async findAll() {
    return Rental.findAll({
      include: [User, Car]
    });
  }

  async findById(id) {
    return Rental.findByPk(id, {
      include: [User, Car]
    });
  }

  async update(id, data) {
    await Rental.update(data, {
      where: { id }
    });

    return this.findById(id);
  }

  async delete(id) {
    return Rental.destroy({
      where: { id }
    });
  }

}

module.exports = new RentalRepository();