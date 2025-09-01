var express=require("express");
var obj=require("../controllers/userController");
var validateObj=require("../config/validate");

var appRouter=express.Router();


appRouter.post("/signup",obj.doSignup);

appRouter.post("/login",obj.doLogin);

appRouter.post("/forgot-password",obj.forgotPassword);

appRouter.post("/updatepwd",obj.updatePassword);

module.exports=appRouter;
