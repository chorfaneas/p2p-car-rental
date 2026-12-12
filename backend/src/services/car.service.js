const carRepo = require("../repositories/car.repository");

class CarService {
  async create(data) {
    return carRepo.create(data);
  }

  async getAll() {
    return carRepo.findAll();
  }

  async getById(id) {
    return carRepo.findById(id);
  }

  async update(id, data) {
    return carRepo.update(id, data);
  }

  async delete(id) {
    return carRepo.delete(id);
  }

  async searchNearby(lat, lng, radiusKm) {
    const cars = await carRepo.findAll();

    return cars.filter(car => {
      const distance = this.calculateDistance(
        lat,
        lng,
        car.latitude,
        car.longitude
      );
      return distance <= radiusKm;
    });
  }

  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI/180) *
      Math.cos(lat2 * Math.PI/180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }
}

module.exports = new CarService();