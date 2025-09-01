var express=require("express");
var obj=require("../controllers/donorController");
var validateObj=require("../config/validate");

var appRouter=express.Router();

appRouter.post("/details",validateObj.validateTokenn2 ,obj.doSaveDonorDetails);

appRouter.post("/fetchdetails",obj.doFetchDetails);

appRouter.post("/update",validateObj.validateTokenn2,obj.doUpdateDonorDetails);

appRouter.post("/medicinedetails",validateObj.validateTokenn2,obj.doSaveMedicine);

appRouter.post("/medicinesupdate",validateObj.validateTokenn2,obj.doUpdateMedicineDetails);

appRouter.post("/medicinefetchdet",obj.doFetchMedicineDetails);

appRouter.post("/deletemedicine",obj.doDeleteMedicine);

appRouter.post("/editmed",obj.doUpdateMedicine);

appRouter.post("/equipdetails",validateObj.validateTokenn2,obj.doSaveEquipDonateDetails);

appRouter.post("/fetchequipdetails",obj.doFetchEquipDetails);

appRouter.post("/updatequipdetails",obj.doUpdateEquipDonateDetails);

module.exports=appRouter;