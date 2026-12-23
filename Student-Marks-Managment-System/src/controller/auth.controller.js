require("dotenv").config();
const mongoose=require("mongoose");
const userModel=require("../model/student.model")
const jwt=require("jsonwebtoken");
const bcrypt=require("bcrypt");

async function register(req,res){
    const {name,rollNo,email,phoneNo,dateOfBirth,password,role="student"}=req.body;

    const isStuExist=await userModel.findOne({
        $or:[{email},{rollNo}]
    });
    if(isStuExist){
        return res.status(401).json({
            message:"student is already assigned"
        })
    }
    const hash=await bcrypt.hash(password,10);
    const user=await userModel.create({
        name,
        rollNo,
        email,
        dateOfBirth,
        phoneNo,
        password:hash,
        role,
    })

   res.status(201).json({
    message:"user registered Sucessfully",
    user:{
        id:user._id,
        name:user.name,
        email:user.email,
        phoneNo:user.phoneNo,
        rollNo:user.rollNo,
        role:user.role
    }
   })
}


async function login(req,res){
    const{email,password}=req.body;
    const user=await userModel.findOne({email})

    if(!user){
        return res.status(401).json({
            message:"User does not exist"
        })
    }
    const isPasswordExist=await bcrypt.compare(password,user.password)
    if(!isPasswordExist){
        return res.status(401).json({
            message:"Incorrect Password"
        })
    }

    const token=jwt.sign({
        id:user._id,
        role:user.role
    },process.env.SECRET_KEY)

    res.cookie("ticket",token)
    return res.status(201).json({
        message:"User Logged in successfully",
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            phoneNo:user.phoneNo,
            rollNo:user.rollNo,
            role:user.role
        }
    })
}

async function logOut(req,res){
    res.clearCookie("ticket");
    res.status(200).json({message:"User LogOut successfully"})
}

module.exports={register,login,logOut}