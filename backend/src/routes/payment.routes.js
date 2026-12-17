const express = require("express");
const controller = require("../controllers/payment.controller");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", auth(), controller.create);
router.get("/", auth(["ADMIN"]), controller.getAll);
router.get("/:id", auth(["ADMIN"]), controller.getById);
router.put("/:id", auth(["ADMIN"]), controller.update);
router.delete("/:id", auth(["ADMIN"]), controller.delete);

module.exports = router;