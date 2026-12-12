const paymentService = require("../services/payment.service");

class PaymentController {
  async create(req, res) {
    const payment = await paymentService.create(req.body);
    res.status(201).json(payment);
  }

  async getAll(req, res) {
    const payments = await paymentService.getAll();
    res.json(payments);
  }

  async getById(req, res) {
    const payment = await paymentService.getById(req.params.id);
    res.json(payment);
  }

  async update(req, res) {
    const payment = await paymentService.update(req.params.id, req.body);
    res.json(payment);
  }

  async delete(req, res) {
    await paymentService.delete(req.params.id);
    res.json({ message: "Payment deleted" });
  }
}

module.exports = new PaymentController();