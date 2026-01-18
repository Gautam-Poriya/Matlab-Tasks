const ApiError = require("../../utils/ApiError");
const catchAsync = require("../../utils/catchAsync");
const {
  getAllTodo,
  geyByIdTodos,
  createTodo,
  deleteTodoByTodoId,
  updatTodoById,
  isexistTodoById,
} = require("../../Service/todo.db.service");

const getTodos = catchAsync(async (req, res) => {

  console.log(`User Info In getTodos:`,req.user)
  const allTodos = await getAllTodo(req.user.id);

  return res.status(200).json({ data: allTodos });
});

const getById = catchAsync(async (req, res) => {

    const { id } = req.params;
 
    console.log(`Data is:`,id);
    const getByIdTodo = await geyByIdTodos(id);

    res.status(200).json({
      message: `The user id ${id} being search`,
      todo: getByIdTodo,
    });

})

const createNewTodo =catchAsync( async (req, res, next) => {
    const data=req.user;
    console.log(`The Data is req.user:`,data)
    
    console.log(`Req.body in create New Todo:`,req.body)
    req.body.userId=req.user.userId
    const newTodo = await createTodo(req.body,req.user.id);
    console.log(`New Todo is:`,newTodo)
    return res.status(200).json({
      message: "new Todos added Sucessfully",
      todo: newTodo,
    });
 
})

const delteTodoById =catchAsync( async (req, res) => {

    const { id } = req.params;

   
    const delteTodoById = await deleteTodoByTodoId(id);
    console.log(`The deleted Tod is:`, delteTodoById);
    return res.status(200).json({ message: "Todos Deleted Sucessfully" });
  
})
const updateTodoById = catchAsync(async (req, res) => {
  
  const { id:todoId } = req.params;
  const { todo, completed } = req.body;
  if (!todo) {
    throw new ApiError(400, "Not a Valid  Data WHile Updating:");
  }

  const isExistTodo = await isexistTodoById(todoId);
  if (!isExistTodo) {
    throw new ApiError(404, "Not a Valid todo Data");
  }
  const filter={id:todoId}
  const updatedTodo = await updatTodoById(filter,req.body);

  return res
    .status(200)
    .json({ message: "Todos Updated Sucessfully", data: updatedTodo });
 
})

module.exports = {
  getTodos,
  getById,
  createNewTodo,
  delteTodoById,
  updateTodoById,
};
