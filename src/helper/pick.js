
const pick=(obj, keys)=>{

    return keys.reduce((acc,key)=>{
        if(obj && obj[key]){
            acc[key]=obj[key];
        }
        return acc;
    },{})
}

module.exports={
    pick
}