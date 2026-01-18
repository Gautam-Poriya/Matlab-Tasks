const express=require('express');
const userRouter=express.Router();
const {registerUser,loginUser}=require('../../controllers/user/auth.controller')
const {registerUserSchema,loginUserSchema}=require('../../validation/user/user.validation')
const {todoValidator}=require('../../middlewares/todo.validator.middleware')
userRouter.route('/register')
.post(todoValidator(registerUserSchema),registerUser)

userRouter.route('/login')
.post(todoValidator(loginUserSchema),loginUser)


module.exports=userRouter;