const express = require("express");
const controller = require("../controllers/rental.controller");

const router = express.Router();

const auth = require("../middleware/auth.middleware");

router.get("/pending", auth(["ADMIN", "USER"]), controller.getPending);
router.put("/:id/approve", auth(["ADMIN", "USER"]), controller.approve);
router.put("/:id/reject", auth(["ADMIN", "USER"]), controller.reject);
router.post("/", controller.create);
router.get("/", controller.getAll);
router.get("/car/:carId", controller.getByCarId);
router.get("/:id", controller.getById);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);

module.exports = router;