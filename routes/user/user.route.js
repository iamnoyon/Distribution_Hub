const userRouter = require('express').Router();

// Import the user controller functions
const { createUser } = require('../../controllers/user/user.controller');
const { checkAuth, authorization } = require('../../middlewares/auth/auth.middleware');
const { userValidationRules } = require('../../middlewares/validation/user.validation');
const { validationResultHandler } = require('../../middlewares/validation/validationResult');

// Define your user routes here
userRouter.post(
    '/add-user', 
    checkAuth, 
    authorization(['admin']), 
    userValidationRules(),
    validationResultHandler,
    createUser
);


// Export the user router
module.exports = userRouter;