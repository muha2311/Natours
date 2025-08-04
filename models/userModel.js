const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const userSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please enter your name'],
  },
  email: {
    type: String,
    unique: true,
    required: [true, 'Please enter your e-mail'],
    lowercase: true,
    validate: [validator.isEmail, 'Please enter a valid mail'],
  },
  photo: {
    type: String,
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'tour-guide', 'lead-guide'],
    default: 'user',
  },
  password: {
    type: String,
    minlength: 8,
    required: [true, 'Please enter a valid password'],
    select: false,
  },
  passwordConfirm: {
    type: String,
    required: [true, 'Please enter a valid password'],
    validate: {
      // This only works on SAVE or CREATE
      validator: function (el) {
        return el === this.password;
      },
      message: 'Passwords not matched',
    },
  },
  passwordChangedAt: Date,
  passwordResetToken: String,
  passwordResetExpires: Date,
  active: {
    type: Boolean,
    default: true,
    select: false,
  },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  } else {
    this.password = await bcrypt.hash(this.password, 12);
    this.passwordConfirm = undefined;
    next();
  }
});

userSchema.pre('save', function (next) {
  if (!this.isModified('password') || this.isNew) {
    return next();
  } else {
    this.passwordChangedAt = Date.now() - 1000;
    next();
  }
});

userSchema.pre(/^find/, function (next) {
  this.find({ active: { $ne: false } });
  next();
});
userSchema.methods.checkPassword = async (candidatePassword, userPassword) => {
  return await bcrypt.compare(candidatePassword, userPassword);
};

userSchema.methods.changedAfterPassword = function (JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedPassword = this.passwordChangedAt.getTime() / 1000;
    // The password changed after token is generated (security issue)
    return JWTTimestamp < changedPassword;
  }

  // Password not change ,,, or changed before token was generated
  return false;
};

userSchema.methods.createPasswordResetToken = function () {
  const passwordResetToken = crypto.randomBytes(32).toString('hex');

  this.passwordResetToken = crypto
    .createHash('sha256')
    .update(passwordResetToken)
    .digest('hex');

  this.passwordResetExpires = Date.now() + 10 * 60 * 1000;
  return passwordResetToken;
};

module.exports = mongoose.model('User', userSchema);
