var express=require("express");
var needyObj=require("../controllers/needyController");

var appRouter=express.Router();

appRouter.post("/medicinefinder",needyObj.doFindMedcines);

appRouter.post("/equipfinder",needyObj.doFindEquip);

module.exports=appRouter;