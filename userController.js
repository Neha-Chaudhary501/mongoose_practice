const User=require("./userModules");

exports.getUsers=async(req,res)=>{
    const users=await User.find({});
    res.json(users);
};