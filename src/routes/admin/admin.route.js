const express=require('express');
const adminRouter=express.Router();
const {registerAdmin,loginAdmin}=require('../../controllers/admin/auth.controller')
const {registerUserSchema,loginUserSchema}=require('../../validation/user/user.validation')
const {getAllTodos,
  getAllUsers,
  getAllTodosByuserId,}=require('../../controllers/admin/todo.controller')
const {todoValidator}=require('../../middlewares/todo.validator.middleware')
const {authentication, auth}=require('../../middlewares/auth.middleware')
adminRouter.route('/register')
.post(todoValidator(registerUserSchema),registerAdmin)

adminRouter.route('/login')
.post(todoValidator(loginUserSchema),loginAdmin)

adminRouter.route('/listAllUser')
.get(authentication('admin'),todoValidator(loginUserSchema),getAllUsers)

adminRouter.route('/listAllTodos')
.get(authentication('admin'),todoValidator(loginUserSchema),getAllTodos)

adminRouter.route('/allTodsByUserId/:id')
.get(authentication('admin'),todoValidator(loginUserSchema),getAllTodosByuserId)

module.exports=adminRouter;