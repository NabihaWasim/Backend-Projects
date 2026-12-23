const{body,validationResult}=require("express-validator")

async function validate(req,res,next){
    const error=validationResult(req);
    if(!error.isEmpty()){
        return res.status(400).json({
            message:"Please input Valid data",
            error:error.array()
        })
    }
    next();
}
const rulesValidRegister=[
    body("name")
    .isString()
    .withMessage("Name must be in character")
    .isLength({min:3,max:30})
    .withMessage("Name must be in between 3-30 characters"),

    body("rollNo")
    .isInt()
    .withMessage("Roll NO must be in integer format"),

    body("email")
    .isEmail()
    .withMessage("Email is in incorrect format"),

    body("dateOfBirth")
    .isDate({ format: "YYYY-MM-DD" })
    .withMessage("Date of birth must be in YYYY-MM-DD format"),

    body("role")
    .isIn(["student", "teacher"])
    .withMessage("Role must be either student or teacher"),

    validate

]

module.exports={rulesValidRegister}