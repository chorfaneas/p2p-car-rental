const carService = require("../services/car.service");

class CarController {
  async create(req, res) {
    const carData = { ...req.body, UserId: req.user.id };
    if (req.file) {
      const mimeType = req.file.mimetype;
      const base64Data = req.file.buffer.toString("base64");
      carData.imageData = `data:${mimeType};base64,${base64Data}`;
    }
    const car = await carService.create(carData);
    res.status(201).json(car);
  }

  async getAll(req, res) {
    const cars = await carService.getAll();
    res.json(cars);
  }

  async getById(req, res) {
    const car = await carService.getById(req.params.id);
    res.json(car);
  }

  async update(req, res) {
    const car = await carService.update(req.params.id, req.body);
    res.json(car);
  }

  async delete(req, res) {
    await carService.delete(req.params.id);
    res.json({ message: "Car deleted" });
  }
}

module.exports = new CarController();