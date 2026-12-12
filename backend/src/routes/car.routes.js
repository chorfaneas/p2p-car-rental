const express = require("express");
const controller = require("../controllers/car.controller");
const auth = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

const router = express.Router();

// PUBLIC
router.get("/", controller.getAll);
router.get("/:id", controller.getById);

// AUTHENTICATED
router.post("/", auth(["ADMIN", "USER"]), upload.single("image"), controller.create);
router.put("/:id", auth(["ADMIN", "USER"]), controller.update);
router.delete("/:id", auth(["ADMIN", "USER"]), controller.delete);

module.exports = router;