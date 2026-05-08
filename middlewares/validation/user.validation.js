const { body } = require('express-validator');

// Validation rules for creating a user
const userValidationRules = () => {
    return [
        body('name')
        .notEmpty().withMessage('Name is required')
        .isString().withMessage('Name must be a string'),

        body('email')
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Invalid email format'),

        body('phone')
        .notEmpty().withMessage('Phone is required'),

        body('password')
        .notEmpty().withMessage('Password is required')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),

        body('role')
        .notEmpty().withMessage('Role is required')
        .isIn(['admin', 'dealer_manager', 'hub_manager'])
        .withMessage('Role must be one of admin, dealer_manager, hub_manager')
    ];
};

module.exports = { userValidationRules };