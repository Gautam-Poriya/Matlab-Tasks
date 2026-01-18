const app=require("./app");
const PORT=3000 || 3001;

app.listen(PORT,()=>{
    console.log(`Server is Running on PORT:http://localhost:${PORT}/`);
})