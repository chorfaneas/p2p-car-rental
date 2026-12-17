const express = require("express");
const controller = require("../controllers/rental.controller");

const router = express.Router();

const auth = require("../middleware/auth.middleware");

router.get("/pending", auth(["ADMIN", "USER"]), controller.getPending);
router.put("/:id/approve", auth(["ADMIN", "USER"]), controller.approve);
router.put("/:id/reject", auth(["ADMIN", "USER"]), controller.reject);
router.post("/", auth(), controller.create);
router.get("/", auth(), controller.getAll);
router.get("/car/:carId", controller.getByCarId);
router.get("/:id", auth(), controller.getById);
router.put("/:id", auth(), controller.update);
router.delete("/:id", auth(), controller.delete);

module.exports = router;