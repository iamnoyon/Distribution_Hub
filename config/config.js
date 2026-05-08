require('dotenv').config();

const appConfig = {
    port: process.env.PORT || 3000,
    db_url: process.env.db_URL || 'mongodb://localhost:27017/distribution_hub',
    jwt_secret: process.env.JWT_SECRET || 'your_jwt_secret_key',
    jwt_access_expiration: process.env.ACCESS_TOKEN_JWT_EXPIRATION || '1h',
    jwt_refresh_expiration: process.env.REFRESH_TOKEN_JWT_EXPIRATION || '7d'
}

module.exports = appConfig;