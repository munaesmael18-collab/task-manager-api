require("dotenv").config();

const config = {
  PORT: process.env.PORT || 5000,
  APP_NAME: process.env.APP_NAME || "Task Manager API",
};

module.exports = config;
