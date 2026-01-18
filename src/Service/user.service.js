const prisma=require('../prisma')

async function isUserExisted(email){
    console.log(`Email for DB checking:`,email)
    const result= await prisma.user.findFirst({
        where:{
            email:email 
        },
        // select:{
        //     userEmail:true
        // }
    });
    console.log('Is Existed Email in DB:',result);
    return result
}
async function findeUserById(userId){
    return await prisma.user.findUnique({
        where:{
            id:userId
        }
    })
}
async function createUser(body){
    console.log(`Body in create User:`,body);
    return await prisma.user.create({
        data:{
        name:body.name,
        email:body.email,
        password:body.hashedPassword,
        role:body.role
        }
    })
}
module.exports={
    isUserExisted,
    createUser,
    findeUserById
}