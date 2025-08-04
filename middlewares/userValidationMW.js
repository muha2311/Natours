const userValidation = require('../utils/userValidation');
const AppError = require('./../utils/appError');

const validateUser = (req, res, next) => {
  const { error } = userValidation.validate(req.body.name);
  if (error) return next(new AppError(error.details[0].message, 400));
  next();
};

module.exports = { validateUser };
