const ApiError = require("../../utils/ApiError");
const catchAsync = require("../../utils/catchAsync");

const {
  getAllUser,
  getAllTodoWithUser,
  getAllTodosById,
} = require("../../Service/admin.service");
const getAllTodos =catchAsync( async (req, res, next) => {
  console.log(`Req.body:`,req.body)
  const allTodos = await getAllTodoWithUser();
  return res.status(200).json({ data: allTodos });
})

const getAllUsers = catchAsync(async (req, res, next) => {
  const allUsers = await getAllUser();
  return res.status(200).json({ data: allUsers });
})
const getAllTodosByuserId = catchAsync(async (req, res, next) => {

  console.log(`Req.body:`,req.body)
  console.log(`Req.params:`,req.params)
  const allTodosByUserId = await getAllTodosById(req.params.id);
  return res.status(200).json({ data: allTodosByUserId });
})
module.exports = {
  getAllTodos,
  getAllUsers,
  getAllTodosByuserId,
};
