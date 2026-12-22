require("dotenv").config();
const mongoose=require("mongoose");

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGODB)
        console.log("Database connected successfully")
    }catch(error){
        return res.status(500).json({
            message:"Connection failed",
            error:error.message
        })
    }
}

module.exports=connectDB;