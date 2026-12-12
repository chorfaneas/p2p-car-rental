const paymentRepo = require("../repositories/payment.repository");

class PaymentService {
  async create(data) {
    return paymentRepo.create(data);
  }

  async getAll() {
    return paymentRepo.findAll();
  }

  async getById(id) {
    return paymentRepo.findById(id);
  }

  async update(id, data) {
    return paymentRepo.update(id, data);
  }

  async delete(id) {
    return paymentRepo.delete(id);
  }
}

module.exports = new PaymentService();