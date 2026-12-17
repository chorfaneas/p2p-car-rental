require("dotenv").config();

// Every secret and connection setting comes from backend/.env. There are no fallbacks:
// a missing value stops the server at startup with a list of what to set.
const REQUIRED = {
  DB_HOST: "MySQL host, e.g. localhost",
  DB_NAME: "MySQL schema name, e.g. car_rental",
  DB_USER: "MySQL user",
  JWT_SECRET: "a long random string used to sign login tokens",
};
// DB_PASS must be present but may be empty (a local MySQL user without a password).
const REQUIRED_MAY_BE_EMPTY = { DB_PASS: "password of the MySQL user (may be empty)" };

const missing = [
  ...Object.keys(REQUIRED).filter((name) => !process.env[name]),
  ...Object.keys(REQUIRED_MAY_BE_EMPTY).filter((name) => process.env[name] === undefined),
];
if (missing.length) {
  const all = { ...REQUIRED, ...REQUIRED_MAY_BE_EMPTY };
  throw new Error(
    "Missing required environment variables:\n" +
      missing.map((name) => `  - ${name}: ${all[name]}`).join("\n") +
      "\nCopy backend/.env.example to backend/.env and fill in these values."
  );
}

module.exports = {
  DB_HOST: process.env.DB_HOST,
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASS,
  JWT_SECRET: process.env.JWT_SECRET,
};
