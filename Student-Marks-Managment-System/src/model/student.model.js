const mongoose=require("mongoose");

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    rollNo:{
        type:Number,
        min:1,
        max:999,
        required:true,
        validate:{
            validator:Number.isInteger,
            message:"{value} is not a Number"
        }
    },
    phoneNo:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    dateOfBirth:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true,
        enum:["student","teacher"],
        default:"student"
    }
})

const userModel=mongoose.model("student",userSchema)

module.exports=userModel;