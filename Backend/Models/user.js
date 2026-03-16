const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    email : {
        type : String,
        require : true
    },
    name : {
        type : String,
        require : true
    },
    role:{
        type : String,
        default : "user"
    },
    photo:{
        type:String,
    },    
},{timestamps:true});

const userModel = mongoose.model("user",userSchema)
module.exports = userModel;