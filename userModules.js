const mongoose =require("mongoose");
const userSchema=new mongoose.Schema({
    _id:Number,
    name:String,
    age:Number,
    course:String,
    Skills:[String],
    adress:{city:String,pincode:Number},
    isActive:Boolean,
    marks:[{subject:String,Score:Number}],
});
const user=mongoose.model("user",userSchema,"student");
module.exports=user;