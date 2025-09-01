var mongoose=require("mongoose");

var donorEquipObj={
    donorEmail:String,
    equipmentName:String,
    equipmentType:String,
    brand:String,
    condition:String,
    purchaseYear:Number,
    description:String,
    quantity:Number,
    image:String,
}

var ver={
    versionKey:false,
}

const donorEquipSchema=new mongoose.Schema(donorEquipObj,ver);
var donorEquipColRef=mongoose.model("EquipDonor",donorEquipSchema);

module.exports=donorEquipColRef;