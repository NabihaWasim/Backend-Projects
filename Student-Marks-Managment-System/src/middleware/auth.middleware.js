const jwt=require("jsonwebtoken");

async function authTeacher(req,res,next){
    const token=req.cookies.ticket;
    try{
        if(!token){
        return res.status(401).json({
                message:"Please login first to proceed"
           })
        }

        const correct=jwt.verify(token,process.env.SECRET_KEY);
    
        if(correct.role!=="teacher"){
            return res.status(403).json({
                message:"only Teachers can work on  marks"
            })
        } 
        req.user=correct;
        next();

    }catch(err){
        return res.status(500).json({
            message:"Failed",
            err:err.message
        })
    }
}

async function authStudent(req,res,next){
    const token=req.cookies.ticket;
    try{
        if(!token){
        return res.status(401).json({
                message:"Please login first to proceed"
           })
        }

        const correct=jwt.verify(token,process.env.SECRET_KEY);
    
        if(correct.role!=="student"){
            return res.status(403).json({
                message:"only students can view their own marks"
            })
        }
        req.user=correct;
        next();

    }catch(err){
        return res.status(500).json({
            message:"Failed",
            err:err.message
        })
    }

}

module.exports={authTeacher,authStudent}