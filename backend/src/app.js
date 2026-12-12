const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/user.routes");
const carRoutes = require("./routes/car.routes");
const rentalRoutes = require("./routes/rental.routes");
const paymentRoutes = require("./routes/payment.routes");
const reviewRoutes = require("./routes/review.routes");

const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/users", userRoutes);
app.use("/cars", carRoutes);
app.use("/rentals", rentalRoutes);
app.use("/payments", paymentRoutes);
app.use("/reviews", reviewRoutes);

module.exports = app;