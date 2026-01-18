const express=require("express");
const app=express();
const router=require("./routes/todo/todo.route")
const errorHandler=require("./middlewares/errorHandler")
const notFound=require("./middlewares/notFound");
const userRouter = require("./routes/user/user.route");
const  adminRouter= require("./routes/admin/admin.route")
app.use(express.json())

app.use("/todo",router);
app.use('/user',userRouter)
app.use('/admin',adminRouter)
app.use(notFound);
app.use(errorHandler);
module.exports=app;