const express = require("express");
const controller = require("../controllers/review.controller");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/car/:carId", controller.getByCarId);
router.get("/user", auth(["ADMIN", "USER"]), controller.getByUserId);
router.post("/", auth(["ADMIN", "USER"]), controller.create);

module.exports = router;