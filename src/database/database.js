require("dotenv").config();
const mongoose=require("mongoose");

async function connectDB(){
    console.log("Connecting........")
    try{
        await mongoose.connect(process.env.MONGODB);
        console.log("Databse Connected successfully")
    }catch(error){
        console.log("Failed in connecting",error.message)
    }
}

module.exports=connectDB;