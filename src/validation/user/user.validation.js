const Joi = require("joi");

const registerUserSchema = {
  body: Joi.object({
    name: Joi.string(),
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
};
const loginUserSchema = {
  // params: Joi.object({
  //   id: Joi.string().guid().required(),
  // }),
  body: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
};

module.exports = {
  registerUserSchema,
  loginUserSchema,
};
