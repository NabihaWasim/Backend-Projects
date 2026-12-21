const express=require("express");
const authController=require("../controller/auth.controller")
const authMiddleware=require("../middleware/auth.middleware")

const router=express.Router();

router.post("/register",authMiddleware.rulesOfValidation,authController.registerUser);
router.post("/login",authController.loginUser)
router.post("/logout",authController.logoutUser)

module.exports=router;