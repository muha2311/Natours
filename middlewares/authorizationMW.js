const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');
const jwt = require('jsonwebtoken');
const User = require('./../models/userModel');

const protectRoutes = catchAsync(async (req, res, next) => {
  // 1- Check if there's a token
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return next(
      new AppError('You are not logged in! Please log in to gain access', 401)
    );
  }

  // 2- Verification token
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  // 3- Check if user still exists
  const freshUser = await User.findById(decoded.id);
  if (!freshUser) {
    return next(
      new AppError('The user belonging to this token is no longer exist'),
      401
    );
  } // 4- Check if user changed password after token was issued
  if (freshUser.changedAfterPassword(decoded.iat)) {
    return next(
      new AppError('User recently changed password. Please log in again', 401)
    );
  }
  req.user = freshUser;
  next();
});

const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("You don't have permission to do this action", 403)
      );
    }
    next();
  };
};

module.exports = { protectRoutes, restrictTo };
