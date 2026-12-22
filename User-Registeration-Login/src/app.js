const express=require("express");
const app=express();

const authRoute=require("./routes/auth.route")
app.use(express.json());

app.get("/",(req,res)=>{
    console.log("hello")
})


app.use("/api/auth",authRoute)

module.exports=app;
