const Joi = require('joi');
const nameSchema = Joi.string()
  .min(5)
  .max(20)
  .pattern(/^[A-Za-z\s]+$/)
  .required()
  .messages({
    'string.empty': 'Please enter your name',
    'string.min': 'Name must be at least 5 characters',
    'string.max': 'Name must be less than 20 characters',
    'string.pattern.base': 'Name must contain only letters and spaces',
    'any.required': 'Name is required',
  });

module.exports = nameSchema;
