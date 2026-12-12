const { Payment } = require("../models");

class PaymentRepository {
  async create(data) {
    return Payment.create(data);
  }

  async findAll() {
    return Payment.findAll({ include: { all: true } });
  }

  async findById(id) {
    return Payment.findByPk(id);
  }

  async update(id, data) {
    await Payment.update(data, { where: { id } });
    return this.findById(id);
  }

  async delete(id) {
    return Payment.destroy({ where: { id } });
  }
}

module.exports = new PaymentRepository();