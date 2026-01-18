const prisma=require('../prisma')

async function getAllUser(){
    return await prisma.user.findMany({
        where:{
            role:"user"
        }
    }
        
    );
}
async function getAllTodoWithUser(){
    return await prisma.todo.findMany();
}
async function getAllTodosById(id){
    const usersWithTodos = await prisma.user.findMany({
    where:{
        id:id
    },
    include: {
      todos: true, // This includes all fields from the related Todo model
    },
  })
  return usersWithTodos
}
module.exports={
    getAllUser,
    getAllTodoWithUser,
    getAllTodosById
}