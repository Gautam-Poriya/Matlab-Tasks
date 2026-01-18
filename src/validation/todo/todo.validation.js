const Joi = require("joi");
const todoCreateSchema = {
  //   params: {},
  //   query: {},
  body: Joi.object({
    todo: Joi.string().required(),
    completed: Joi.boolean().default(false),
  }),
};
const getByIdSchema = {
  params: Joi.object({ id: Joi.string().guid().required() }),
}; // query: joi.object(),    // body: joi.object({})}
const deletedTodoSchema = {
  params: Joi.object({ id: Joi.string().guid().required() }),
};
const updateTodoSchema = {
  params: Joi.object({ id: Joi.string().guid().required() }), // query: joi.object({}),
  body: Joi.object({
    todo: Joi.string().required(),
    completed: Joi.boolean().default(false),
  }),
};
module.exports = {
  todoCreateSchema,
  getByIdSchema,
  deletedTodoSchema,
  updateTodoSchema,
};
