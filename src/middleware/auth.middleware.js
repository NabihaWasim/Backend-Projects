const{body,validationResult}=require("express-validator");
async function validate(req,res,next){
    const error=validationResult(req);
    if(!error.isEmpty()){
        return res.status(500).json({
            message:"Format of given data of user is incorrect",
            error:error.array()
        })
    }
    next();
}

const rulesOfValidation=[
    body("name")
    .isString()
    .withMessage("Must be a string of characters")
    .isLength({min:3,max:20})
    .withMessage("Length of name should be between 3-20 characters"),

    body("email")
    .isEmail()
    .withMessage("Email is in incorrect format"),

    body("age")
    .isInt({min:1,max:120})
    .withMessage("Age should be between 1-120 years"),

    validate
]

module.exports={rulesOfValidation};