const { Review, Rental, User } = require("../models");
const { Op } = require("sequelize");

class ReviewController {
  async create(req, res) {
    try {
      const { CarId, comment, rating } = req.body;
      const UserId = req.user.id;

      // Ensure the user has an APPROVED or COMPLETED rental for this car
      const rental = await Rental.findOne({
        where: {
          CarId,
          UserId,
          status: {
            [Op.in]: ["APPROVED", "COMPLETED", "ONGOING"]
          }
        }
      });

      if (!rental) {
        return res.status(403).json({ error: "You can only review a car you have successfully rented." });
      }

      // Check if user already reviewed this car
      const existingReview = await Review.findOne({
        where: { CarId, UserId }
      });

      if (existingReview) {
        return res.status(400).json({ error: "You have already reviewed this car." });
      }

      const review = await Review.create({ CarId, UserId, comment, rating });
      res.status(201).json(review);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getByCarId(req, res) {
    try {
      const reviews = await Review.findAll({
        where: { CarId: req.params.carId },
        include: [{ model: User, attributes: ['id', 'name'] }]
      });
      res.json(reviews);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getByUserId(req, res) {
    try {
      const reviews = await Review.findAll({
        where: { UserId: req.user.id }
      });
      res.json(reviews);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new ReviewController();