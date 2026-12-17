const express = require("express");
const controller = require("../controllers/user.controller");

const router = express.Router();
const auth = require("../middleware/auth.middleware");

router.put("/profile", auth(), controller.updateProfile);
router.post("/", controller.create);
router.post("/login", controller.login);
router.get("/", auth(["ADMIN"]), controller.getAll);
router.get("/:id", auth(), controller.getById);
router.put("/:id", auth(), controller.update);
router.delete("/:id", auth(), controller.delete);

module.exports = router;