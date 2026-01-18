const express=require("express");
const router=express.Router();
const todoControllers=require("../../controllers/user/todo.controller")
const {todoValidator}=require('../../middlewares/todo.validator.middleware')
const {todoCreateSchema, getByIdSchema,
  deletedTodoSchema,
  updateTodoSchema}=require('../../validation/todo/todo.validation')

//user Authorized Function
const {authentication, auth}=require('../../middlewares/auth.middleware')
router.route('/newTodo')
.post(authentication('user'), todoValidator(todoCreateSchema),todoControllers.createNewTodo)

router.route('/list')
.get(authentication('user'),todoControllers.getTodos)


router.route('/:id')
.delete(authentication('user'),todoValidator(deletedTodoSchema),todoControllers.delteTodoById)
.get(authentication('user'),todoValidator(getByIdSchema),todoControllers.getById)
.put(authentication('user'),todoValidator(updateTodoSchema),todoControllers.updateTodoById)
module.exports=router