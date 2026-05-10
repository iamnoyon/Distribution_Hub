const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// import routers
const userRouter = require("./routes/user/user.route");
const authRouter = require("./routes/auth/auth.route");

// Create an instance of the Express application
const app = express();

// Middleware to parse JSON bodies and cookies
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

// database connection
require("./config/db");

// use the imported routers
app.use("/api/v1", authRouter);
app.use("/api/v1/user", userRouter);

// export the app for use in other modules
module.exports = app;
