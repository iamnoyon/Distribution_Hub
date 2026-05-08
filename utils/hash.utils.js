const bcrypt = require("bcrypt");
const saltRounds = 10;

// Function to hash a password
const hashPassword = (password) => {
  const hash = bcrypt.hashSync(password, saltRounds);
  return hash;
};

const comparePassword = (password, hash) => {
    return bcrypt.compareSync(password, hash);
}

module.exports = { hashPassword, comparePassword };
