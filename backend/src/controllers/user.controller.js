const userService = require("../services/user.service");

// A user may read or change only their own account, unless they are an admin.
function isSelfOrAdmin(req) {
  return req.user.role === "ADMIN" || String(req.user.id) === String(req.params.id);
}

class UserController {
  async create(req, res) {
    try {
      // New accounts are always regular users; the role cannot be chosen at registration.
      const { role, ...data } = req.body;
      const user = await userService.create(data);
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async getAll(req, res) {
    const users = await userService.getAll();
    res.json(users);
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const data = await userService.login(email, password);
      res.json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  async updateProfile(req, res) {
    const updated = await userService.update(req.user.id, req.body);
    res.json(updated);
  }

  async getById(req, res) {
    if (!isSelfOrAdmin(req)) return res.status(403).json({ message: "Forbidden" });
    const user = await userService.getById(req.params.id);
    res.json(user);
  }

  async update(req, res) {
    if (!isSelfOrAdmin(req)) return res.status(403).json({ message: "Forbidden" });
    const user = await userService.update(req.params.id, req.body);
    res.json(user);
  }

  async delete(req, res) {
    if (!isSelfOrAdmin(req)) return res.status(403).json({ message: "Forbidden" });
    await userService.delete(req.params.id);
    res.json({ message: "User deleted" });
  }
}

module.exports = new UserController();