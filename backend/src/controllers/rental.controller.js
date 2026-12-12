const rentalService = require("../services/rental.service");

class RentalController {
  async create(req, res) {
    try {
      const rental = await rentalService.createRental(req.body);
      res.status(201).json(rental);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async getAll(req, res) {
    const rentals = await rentalService.getAll();
    res.json(rentals);
  }

  async getById(req, res) {
    const rental = await rentalService.getById(req.params.id);
    res.json(rental);
  }

  async getByCarId(req, res) {
    try {
      const rentals = await rentalService.getRentalsByCarId(req.params.carId);
      res.json(rentals);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async update(req, res) {
    const rental = await rentalService.completeRental(req.params.id);
    res.json(rental);
  }

  async approve(req, res) {
    try {
      const rentalInfo = await rentalService.getById(req.params.id);
      if (!rentalInfo || rentalInfo.Car.UserId !== req.user.id) {
         return res.status(403).json({ error: "Unauthorized to approve this rental" });
      }
      const rental = await rentalService.approveRental(req.params.id);
      res.json(rental);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
  
  async getPending(req, res) {
    try {
      let rentals = await rentalService.getPending();
      // Filter pending rentals to only return those belonging to the logged-in owner
      rentals = rentals.filter(r => r.Car && r.Car.UserId === req.user.id);
      res.json(rentals);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async reject(req, res) {
    try {
      const rentalInfo = await rentalService.getById(req.params.id);
      if (!rentalInfo || rentalInfo.Car.UserId !== req.user.id) {
         return res.status(403).json({ error: "Unauthorized to reject this rental" });
      }
      const rental = await rentalService.rejectRental(req.params.id);
      res.json(rental);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async delete(req, res) {
    await rentalService.delete(req.params.id);
    res.json({ message: "Deleted" });
  }
}

module.exports = new RentalController();