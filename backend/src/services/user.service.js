const userRepo = require("../repositories/user.repository");
const bcrypt = require("bcrypt");

const jwtConfig = require("../config/jwt");

class UserService {
  async create(data) {
    const existing = await userRepo.findByEmail(data.email);
    if (existing) throw new Error("Email already exists");

    const hashed = await bcrypt.hash(data.password, 10);
    return userRepo.create({ ...data, password: hashed });
  }

  async getAll() {
    return userRepo.findAll();
  }

  async getById(id) {
    return userRepo.findById(id);
  }

  async login(email, password) {
  const user = await userRepo.findByEmail(email);
  if (!user) throw new Error("Invalid credentials");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid credentials");

  const token = jwtConfig.generateToken(user);

  return { user, token };
  }

  async update(id, data) {
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return userRepo.update(id, data);
  }

  async delete(id) {
    return userRepo.delete(id);
  }
}

module.exports = new UserService();