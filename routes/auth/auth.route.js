const authRouter = require("express").Router();
const {
  loginUser,
  getUserDetails,
  logoutUser
} = require("../../controllers/user/user.controller");
const { checkAuth } = require("../../middlewares/auth/auth.middleware");

// routes
authRouter.post("/login", loginUser);
authRouter.post("/logout", checkAuth, logoutUser);
authRouter.get("/me", checkAuth, getUserDetails);

// export the auth router
module.exports = authRouter;
