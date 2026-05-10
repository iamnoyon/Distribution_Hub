const userRouter = require('express').Router();

// Import the user controller functions
const { createUser, getUserDropdown } = require('../../controllers/user/user.controller');
const { checkAuth, authorization } = require('../../middlewares/auth/auth.middleware');
const { userValidationRules } = require('../../middlewares/validation/user.validation');
const { validationResultHandler } = require('../../middlewares/validation/validationResult');

// Define your user routes here
userRouter.post(
    '/create-admin', 
    checkAuth, 
    authorization(['superadmin']), 
    userValidationRules(),
    validationResultHandler,
    createUser
);

userRouter.post(
    '/create-dp-manager',
    checkAuth,
    authorization(['superadmin', 'admin']),
    userValidationRules(),
    validationResultHandler,
    createUser
)

userRouter.get('/dropdown', checkAuth, getUserDropdown);


// Export the user router
module.exports = userRouter;