const mongoose=require("mongoose");

const marksSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"student",
        required:true,
        unique:true
    },
    Science:{
        type:Number,
        default:null,
        min:0,
        max:100
    },
    Mathematics:{
        type:Number,
        default:null,
        min:0,
        max:100
    },
    English:{
        type:Number,
        default:null,
        min:0,
        max:100
    },
    Hindi:{
        type:Number,
        default:null,
        min:0,
        max:100
    },
})

const marksModel=mongoose.model("marks",marksSchema);
module.exports=marksModel;