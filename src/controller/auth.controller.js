require("dotenv").config();
const mongoose=require("mongoose");
const userModel=require("../model/user.model");
const jwt=require("jsonwebtoken");
const cookie=require("cookie-parser");
const bcrypt=require("bcrypt");

async function registerUser(req,res){
    const{name,email,phoneNo,age,password}=req.body;
    const mail=await userModel.findOne({email});
    if(mail){
        return res.status(400).json({
            message:"User already exist with given email"
        })
    }
    const hash=await bcrypt.hash(password,10)
    const user=await userModel.create({
        name,
        email,
        phoneNo,
        age,
        password:hash
    })
    return res.status(201).json({
        message:"User registrered successfully",
        id:user._id,
        name:user.name,
        email:user.email,
        phoneNo:user.phoneNo,
        age:user.age
        
    })
}

async function loginUser(req,res){
    const{email,password}=req.body;
    const user=await userModel.findOne({email});
    if(!user){
        return res.status(400).json({
            message:"No user exist with this mail"
        })
    }
    const isPasswordCorrect=await bcrypt.compare(password,user.password);
    if(!isPasswordCorrect){
        return res.status(400).json({
            message:"PAssword is incorrect"
        })
    }
    const token=jwt.sign(
        { id:user._id },
        process.env.SECRET_KEY
    )
    res.cookie("token",token);
    return res.status(200).json({
        message:"User Logged in Successfully",
        id:user._id,
        name:user.name,
        email:user.email,
        phoneNo:user.phoneNo,
        age:user.age
    })
}

async function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"User Logout Successfully"
    })
}

module.exports={registerUser,loginUser,logoutUser}