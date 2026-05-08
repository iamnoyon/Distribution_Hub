const jwt = require('jsonwebtoken');
const appConfig = require('../config/config');

// Function to generate a JWT token
const generateAccessToken = (payload) => {
    return jwt.sign(
        payload,
        appConfig.jwt_secret,
        { expiresIn: appConfig.jwt_access_expiration}
    )
}

const generateRefreshToken = (payload) => {
    return jwt.sign(
        payload,
        appConfig.jwt_secret,
        { expiresIn: appConfig.jwt_refresh_expiration }
    )
}

const verifyToken = (token) => {
    try {
        const decoded = jwt.verify(token, appConfig.jwt_secret);
        return decoded;
    }catch (error) {
        return null;
    }
}

// Export the functions
module.exports = {
    generateAccessToken,
    generateRefreshToken,
    verifyToken
}