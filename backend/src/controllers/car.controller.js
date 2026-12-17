const carService = require("../services/car.service");

// Only the car's owner or an admin may change or delete it.
async function canModifyCar(req, res) {
  const car = await carService.getById(req.params.id);
  if (!car) {
    res.status(404).json({ message: "Car not found" });
    return false;
  }
  if (req.user.role !== "ADMIN" && car.UserId !== req.user.id) {
    res.status(403).json({ message: "Forbidden" });
    return false;
  }
  return true;
}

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
    if (!(await canModifyCar(req, res))) return;
    const { UserId, ...changes } = req.body; // ownership cannot be reassigned through this route
    const car = await carService.update(req.params.id, changes);
    res.json(car);
  }

  async delete(req, res) {
    if (!(await canModifyCar(req, res))) return;
    await carService.delete(req.params.id);
    res.json({ message: "Car deleted" });
  }
}

module.exports = new CarController();