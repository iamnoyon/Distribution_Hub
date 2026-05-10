const mongoose = require("mongoose");
const crypto = require("crypto");

const userSchema = mongoose.Schema({
  id: {
    type: String,
    default: () => crypto.randomUUID(),
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: false,
  },
  role: {
    type: String,
    enum: ["superadmin", "admin", "dp_manager", "outlet_manager", "staff"],
  },
  status: {
    type: String,
    enum: ["1", "0", "2", "3", "4"], // 1: active, 0: inactive, 2: pending, 3: approved, 4: suspended
    default: "1",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  createdBy: {
    type: String,
    required: false,
  },
  updatedBy: {
    type: String,
    required: false,
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
