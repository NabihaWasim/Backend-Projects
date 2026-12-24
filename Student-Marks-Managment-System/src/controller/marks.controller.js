const marksModel=require("../model/marks.model");
const userModel=require("../model/student.model");

async function myMarks(req,res){
    const marks=await marksModel.findOne({
        user:req.user.id
    })
    if(!marks){
        return res.status(400).json({
            message:"Marks are not assigned yet"
        })
    }
    res.status(200).json({
        message:"Message fetched successfully",
        marks:marks
    })
}

async function giveMarks(req,res){
    const{rollNo,Science,Mathematics,English,Hindi}=req.body
    const student=await userModel.findOne({rollNo});
    if(!student){
        return res.status(401).json({
            message:"No Student exist with this Roll-No"
        })
    }

    const marksExist=await marksModel.findOne({user:student._id})
    if(marksExist){
        return res.status(200).json({
            message:"Marks already assigned to the student with Roll NO",
            rollNo:rollNo,
            marks:marksExist
        })
    }

    try{
        const marks=await marksModel.create({
            user:student._id,
            Science,
            Mathematics,
            English,
            Hindi
        })
        return res.status(201).json({
            message:"Marks assigned successfully"
       })

    }catch(err){
        return res.status(500).json({
            message:"Error in creating",
            err:err.message
        })
    }

    
}

async function viewMarks(req,res){
    const {rollNo}=req.params;
    const student=await userModel.findOne({rollNo})
    if(!student){
        return res.status(400).json({
            message:"Student does not exist"
        })
    }
    const marks=await marksModel.findOne(
        {user:student._id}
    )
    if(!marks){
        return res.status(400).json({
            message:"No marks are assigned yet"
        })
    }
    
    return res.status(200).json({
        message:"Marks fetched successfully",
        marks:marks
    })
}

async function viewAllMarks(req,res){
    const marks=await marksModel.find();
    if(marks.length==0){
        return res.status(404).json({
            message:"No marks are assigned yet"
        })
    }
    return res.status(200).json({
        message:"Marks of all students fetched successfully",
        marks:marks
    })
}

async function updateMarks(req,res){
    const{Science,Mathematics,English,Hindi}=req.body;
    const {rollNo}=req.params;
    const studentExist=await userModel.findOne({rollNo})
    if(!studentExist){
        return res.status(400).json({
            message:"No student exist with this Roll No"
        })
    }
    const marks=await marksModel.findOne({user:studentExist._id})
    if(!marks){
        return res.status(400).json({
            message:"Marks of the students are not recorded yet"
        }) 
    }
    const updatedSubjects = {};
        if (Science !== undefined) {
            updatedSubjects.Science = Science;
        }

        if (Mathematics !== undefined) {
            updatedSubjects.Mathematics = Mathematics;
        }

        if (English !== undefined) {
            updatedSubjects.English = English;
        }

        if (Hindi !== undefined) {
            updatedSubjects.Hindi = Hindi;
        }
        if (Object.keys(updatedSubjects).length === 0) {
            return res.status(400).json({
                message: "Please provide at least one subject to update"
            });
        }

   const updateMarks=await marksModel.findOneAndUpdate({
    user:studentExist._id},
    {$set:updatedSubjects},
    {new:true,runValidators:true}
   )
   return res.status(200).json({
    message:"Marks of the student updated successfully",
    marks:updateMarks
   })
}

async function deleteMarks(req,res){
    try{
        const {rollNo}=req.params;
        const studentExist=await userModel.findOne({rollNo})
        if(!studentExist){
            return res.status(400).json({
                message:"No student exist with this Roll No"
            })
        }
        const deleteMarks=await marksModel.findOneAndDelete({user:studentExist._id})
        const deleteStudent=await userModel.findOneAndDelete({_id:studentExist._id})
        return res.status(200).json({
            message:"Account of the student deleted successfully",
        })
    }catch(error){
        return res.status(500).json({
            message:"Internal Server error",
            error:error.message
        })
    }
}

async function viewAll(req,res){
    try{
        //fetch all students where role=students
        const student=await userModel.find({role:"student"})
        .select("-password")
        .lean();

    //fetch all marks from marks model
        const allMarks=await marksModel.find({
            user:{$in:student.map(student=>student._id)}
        })
        .lean();

        // make a mao which will contain values of student and their marks in keyvalue pairs
        // Create a Map to match student IDs with marks
        const marksMap=new Map();  //initially empty
            allMarks.forEach(marks=>{
                marksMap.set(marks.user.toString(),{
                    Science:marks.Science,
                    Mathematics:marks.Mathematics,
                    English:marks.English,
                    Hindi:marks.Hindi
                })
            })

        //combine students with marks
        const result=student.map(student=>({
             ...student,
            marks:marksMap.get(student._id.toString() || null)
        }));

        return res.status(200).json({
            message:"All students wuth their marks fetched successfully",
            students:result,
            totalStudent:result.length
        })


    }catch(err){
        return res.status(500).json({
            message:"Something failed",
            err:err.message
        })
    }
    

}

module.exports={giveMarks,myMarks,viewMarks,viewAllMarks,updateMarks,deleteMarks,viewAll}