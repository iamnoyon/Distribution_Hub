const User = require("../../models/user.model");
const { hashPassword, comparePassword } = require("../../utils/hash.utils");
const { generateAccessToken, verifyToken } = require("../../utils/token.util");

// Create a new user
const createUser = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;
    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        status_code: 400,
        message: "User already exists",
      });
    }

    // Create a new user
    const newUser = new User({
      name: name,
      email: email,
      phone: phone,
      password: hashPassword(password),
      role: role,
      status: req.user.role === "superadmin" ? "1" : "3",
      createdBy: req.user.id,
    });
    await newUser.save();

    return res.status(201).json({
      success: true,
      status_code: 201,
      message: "User created successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      status_code: 500,
      message: "Error creating user",
      error: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // find the user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        status_code: 404,
        message: "User not found",
      });
    }

    // compare the password
    const isMatch = comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        status_code: 401,
        message: "Invalid password",
      });
    }

    // if the password is correct, return the user details (excluding the password)
    const token = generateAccessToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      path: "/",
    });

    return res.status(200).json({
      success: true,
      status_code: 200,
      message: "User logged in successfully",
      token: token,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      status_code: 500,
      message: "Error logging in user",
      error: error.message,
    });
  }
};

const getUserDetails = async (req, res) => {
  try {
    const userEmail = req.user.email;
    const user = await User.findOne({ email: userEmail }).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        status_code: 404,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      status_code: 200,
      user: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      status_code: 500,
      message: "Error retrieving user details",
      error: error.message,
    });
  }
};

// logout user
const logoutUser = (req, res) => {
  const token = "token";
  try {
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
    });
    return res.status(200).json({
      success: true,
      status_code: 200,
      message: "User logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      status_code: 500,
      message: "Error logging out user",
      error: error.message,
    });
  }
};

// get user dropdown data
const getUserDropdown = async (req, res) => {
  try {
    const users = await User.find({
      status: "1",
      role: { $nin: ["admin", "superadmin"] },
    }).select("id name");
    return res.status(200).json({
      success: true,
      status_code: 200,
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      status_code: 500,
      message: "Error retrieving user dropdown data",
      error: error.message,
    });
  }
};

// export the controller functions
module.exports = {
  createUser,
  loginUser,
  getUserDetails,
  logoutUser,
  getUserDropdown,
};
