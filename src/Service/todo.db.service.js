const prisma=require('../prisma')

async function getAllTodo(userId){
    return await prisma.todo.findMany({
      where:{
        userId:userId
      }
    });
}
async function geyByIdTodos(todoId){
    return  await prisma.todo.findUnique({
      where:{
        id:todoId
      }
    })
}

async function createTodo(body,id){
    return await prisma.todo.create({
      data: {
        data: body.todo,
        completed:body.completed,
        userId:id
      },
    });
}
async function deleteTodoByTodoId(todoId){
    return await prisma.todo.delete({
      where: {
        id: todoId,
      },
    });
}
async function updatTodoById(filter,body){
    return await prisma.todo.update({
      where: filter,
      
      
      data: {
        data: body.todo,
        completed: body.completed,
       
      },
    });
}
async function isexistTodoById(todoid){
    const result= await prisma.todo.findUnique({
        where:{
            id:todoid
        },
        select:{
            id:true
        }
    })
    console.log(`The result:`,result)
    return result;

}
module.exports={
    getAllTodo,
    geyByIdTodos,
    createTodo,
    deleteTodoByTodoId,
    updatTodoById,
    isexistTodoById
}