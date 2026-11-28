const ApiError = require('../utils/ApiError');

const validateRequest = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (err) {
    if (err.name === 'ZodError') {
      const errors = err.issues.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      }));
      return next(new ApiError(400, 'Validation Error', errors));
    }
    next(err);
  }
};

module.exports = validateRequest;
