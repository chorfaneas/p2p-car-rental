const app = require("./src/app");
const { sequelize } = require("./src/models");

const PORT = 5000;

sequelize.authenticate()
  .then(() => {
    console.log("Database connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Unable to connect to DB:", err);
  });