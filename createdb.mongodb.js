const mongoose=require("mongoose");
const connectDB=async()=>{
   
        await 
        mongoose.connect("mongodb://localhost:27017/gla")
        .then(() => console.log("Connected to MongoDB"))
        .catch((error) => console.log(error));
};
module.exports=connectDB
