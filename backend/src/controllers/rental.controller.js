const rentalService = require("../services/rental.service");

// A rental concerns the renter and the owner of the rented car.
function isRenter(req, rental) {
  return rental.UserId === req.user.id;
}
function isCarOwner(req, rental) {
  return rental.Car && rental.Car.UserId === req.user.id;
}
function isAdmin(req) {
  return req.user.role === "ADMIN";
}

class RentalController {
  async create(req, res) {
    try {
      // The renter is always the logged-in user, whatever the request body says.
      const rental = await rentalService.createRental({ ...req.body, UserId: req.user.id });
      res.status(201).json(rental);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async getAll(req, res) {
    const rentals = await rentalService.getAll();
    // Admins see every rental; others only rentals they made or that involve their cars.
    res.json(isAdmin(req) ? rentals : rentals.filter(r => isRenter(req, r) || isCarOwner(req, r)));
  }

  async getById(req, res) {
    const rental = await rentalService.getById(req.params.id);
    if (!rental) return res.status(404).json({ message: "Rental not found" });
    if (!isAdmin(req) && !isRenter(req, rental) && !isCarOwner(req, rental)) {
      return res.status(403).json({ message: "Forbidden" });
    }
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
    const existing = await rentalService.getById(req.params.id);
    if (!existing) return res.status(404).json({ message: "Rental not found" });
    if (!isAdmin(req) && !isCarOwner(req, existing)) {
      return res.status(403).json({ message: "Forbidden" });
    }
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
    const existing = await rentalService.getById(req.params.id);
    if (!existing) return res.status(404).json({ message: "Rental not found" });
    if (!isAdmin(req) && !isRenter(req, existing)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    await rentalService.delete(req.params.id);
    res.json({ message: "Deleted" });
  }
}

module.exports = new RentalController();