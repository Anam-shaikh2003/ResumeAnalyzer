const userModel = require('../Models/user');

exports.register = async(req,res)=>{
    try{
        const {name,email,photo} = req.body;
        const userexist = await userModel.findOne({email:email})
        if(!userexist){
            let newuser = new userModel({name,email,photo})
            await newuser.save();
            return res.status(200).json({
                message: "user registration successfully",
                user : newuser,
            })
        }
         return res.status(200).json({
                message: "Welcome back",
                user : userexist,
            })

    }catch (err){
        console.log(err);
        res.status(500).json({error:"server error" , message:err.message})
        
    }
}