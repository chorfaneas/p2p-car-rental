const rentalRepo = require("../repositories/rental.repository");
const carRepo = require("../repositories/car.repository");
const { Rental } = require("../models");
const { Op } = require("sequelize");

class RentalService {

  async isCarAvailable(carId, startDate, endDate) {

    const overlapping = await Rental.findOne({
      where: {
        CarId: carId,
        status: {
          [Op.in]: ["PENDING", "APPROVED", "ONGOING"]
        },
        [Op.or]: [
          {
            startDate: { [Op.between]: [startDate, endDate] }
          },
          {
            endDate: { [Op.between]: [startDate, endDate] }
          },
          {
            startDate: { [Op.lte]: startDate },
            endDate: { [Op.gte]: endDate }
          }
        ]
      }
    });

    return !overlapping;
  }


  async createRental(data) {

    const car = await carRepo.findById(data.CarId);
    if (!car) {
      throw new Error("Car not found");
    }

    const available = await this.isCarAvailable(
      data.CarId,
      data.startDate,
      data.endDate
    );

    if (!available) {
      throw new Error("Car not available for selected dates");
    }

    const days =
      (new Date(data.endDate) - new Date(data.startDate)) /
      (1000 * 60 * 60 * 24);

    if (days <= 0) {
      throw new Error("Invalid rental period");
    }

    const totalPrice = days * car.pricePerDay;

    return rentalRepo.create({
      ...data,
      totalPrice,
      status: "PENDING"
    });
  }


  async approveRental(id) {
    return rentalRepo.update(id, { status: "APPROVED" });
  }


  async rejectRental(id) {
    return rentalRepo.update(id, { status: "REJECTED" });
  }

  async update(id, data) {
    return rentalRepo.update(id, data);
  }


  async startRental(id) {
    return rentalRepo.update(id, { status: "ONGOING" });
  }


  async completeRental(id) {
    return rentalRepo.update(id, { status: "COMPLETED" });
  }


  async cancelRental(id) {
    return rentalRepo.update(id, { status: "CANCELLED" });
  }


  async getAll() {
    return rentalRepo.findAll();
  }


  async getPending() {
    return Rental.findAll({
      where: { status: "PENDING" },
      include: { all: true }
    });
  }


  async getById(id) {
    return rentalRepo.findById(id);
  }

  async getRentalsByCarId(carId) {
    return Rental.findAll({
      where: {
        CarId: carId,
        status: {
          [Op.in]: ["PENDING", "APPROVED", "ONGOING"]
        }
      }
    });
  }

  async delete(id) {
    return rentalRepo.delete(id);
  }

}

module.exports = new RentalService();