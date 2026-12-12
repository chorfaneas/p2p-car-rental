const express = require("express");
const controller = require("../controllers/user.controller");

const router = express.Router();
const auth = require("../middleware/auth.middleware");

router.put("/profile", auth(), controller.updateProfile);
router.post("/", controller.create);
router.post("/login", controller.login);
router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);

module.exports = router;