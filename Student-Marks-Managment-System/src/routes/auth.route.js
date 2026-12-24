const express=require("express");
const router=express.Router();
const authController=require("../controller/auth.controller")
const authMiddleware=require("../middleware/auth.middleware")
const marksController=require("../controller/marks.controller")
const validateMiddleware=require("../middleware/validate.middleware")

router.post("/register",validateMiddleware.rulesValidRegister,authController.register);
router.post("/login",authController.login);
router.post("/logOut",authController.logOut)

router.post("/giveMarks",authMiddleware.authTeacher,marksController.giveMarks)
router.get("/myMarks",authMiddleware.authStudent,marksController.myMarks)
router.get("/viewMarks/:rollNo",authMiddleware.authTeacher,marksController.viewMarks)
router.get("/viewAllMarks",authMiddleware.authTeacher,marksController.viewAllMarks)
router.patch("/updateMarks/:rollNo",authMiddleware.authTeacher,marksController.updateMarks)
router.delete("/delete/:rollNo",authMiddleware.authTeacher,marksController.deleteMarks)
router.get("/viewAll",authMiddleware.authTeacher,marksController.viewAll)


module.exports=router;