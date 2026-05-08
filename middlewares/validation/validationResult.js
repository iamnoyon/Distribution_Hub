const { validationResult } = require('express-validator');

const validationResultHandler = (req, res, next) => {
    const result = validationResult(req);

    if (!result.isEmpty()) {
        const formattedErrors = {};

        result.array().forEach((err) => {
            // only keep first error per field
            if (!formattedErrors[err.path]) {
                formattedErrors[err.path] = err.msg;
            }
        });

        return res.status(400).json({
            success: false,
            status_code: 400,
            message: 'Validation errors',
            errors: formattedErrors
        });
    }

    next();
};

module.exports = { validationResultHandler };