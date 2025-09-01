var donorColRef=require("../models/donorModel");
var availMedicineColRef=require("../models/availmedicineModel");
var donorEquipColRef=require("../models/donorEquipModel");

async function doFindMedcines(req,resp)
{
    const {city, medicineName} =req.body;

    try{
        const donorCity=await donorColRef.find({currentCity: new RegExp(`^${city}$`, "i"),});
        const donorEmails=donorCity.map((donor)=> donor.emailId);

        const medicines=await availMedicineColRef.find({
            emailId: { $in: donorEmails },
            medicine: new RegExp(medicineName, "i"),
        });

        resp.json({status:true, msg:"Results Found", obj:medicines});
    }catch(err){
        resp.json({status:false, msg:err.message});
    }
}

async function doFindEquip(req,resp)
{
    const {city,equipmentName} =req.body;

    try{
        const donorCity=await donorColRef.find({currentCity: new RegExp(`^${city}$`, "i"),});
        const donorEmail=donorCity.map((donor)=>donor.emailId);

        const equipments=await donorEquipColRef.find({
            donorEmail: { $in: donorEmail },
            equipmentName: new RegExp(equipmentName, "i"),
        });

        resp.json({status:true, msg:"Results Found", obj:equipments});
    } catch(err){
        resp.json({status:false,msg:err.message});
    }
}

module.exports={doFindMedcines, doFindEquip};