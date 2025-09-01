var mongoose=require("mongoose");

var availMedicineObj={
    emailId:String,
    medicine: String,
    company:String, 
    expiryDate: Date, 
    packing:String, 
    qty:Number, 
    otherInfo:String, 
}

var ver={
    versionKey:false,
}

const availMedicineSchema=new mongoose.Schema(availMedicineObj,ver);
var availMedicineColRef=mongoose.model("medicinesavailable",availMedicineSchema);

module.exports=availMedicineColRef;