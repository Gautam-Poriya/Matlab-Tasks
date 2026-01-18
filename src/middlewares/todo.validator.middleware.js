const Joi = require('joi');
const ApiError = require("../utils/ApiError");
const catchAsync = require("../utils/catchAsync")
const {pick}=require('../helper/pick')
const todoValidator=  (schema)=>(req,res,next)=>{
    try{    
       
        const reqValidatioData=['params','query','body'];
        const schemaObj = pick(schema, reqValidatioData);
        const result= pick(req, Object.keys(schemaObj));
        console.log(`Result`,result)
         const {error,value}=Joi.compile(schemaObj).validate(result);
        if(error){
            console.log(error)
          return next(new ApiError(400,error.details[0].message ||"Data is not valid during the validation process!!"));
        }else{
            console.log('Data Is Pure:',value);
        }
         console.log(`Req Data:`,req.body)
         Object.assign(req, value)
        
        next()
    }catch(error){
        console.log('Error WHile Validating The req.body data:')
       
        next(error);
    }
}


module.exports={
     todoValidator
    
}
