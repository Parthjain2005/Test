const Joi = require('joi');

const registerSchema = Joi.object({
  email: Joi.string().email().required().custom((value, helpers) => {
    if (!value.endsWith('@thapar.edu')) {
      return helpers.message('Email must be a valid @thapar.edu address');
    }
    return value;
  }),
  password: Joi.string().min(8).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required(),
});

const resetPasswordSchema = Joi.object({
  token: Joi.string().required(),
  password: Joi.string().min(8).required(),
});

module.exports = {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
};
