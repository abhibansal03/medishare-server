var mongoose=require("mongoose");

var donorObj={
    emailId:{type:String, require:true,index:true,unique:true},
    name:String,
    age:Number,
    gender:String,
    currentAddress:String,
    currentCity:String,
    contactNumber:Number,
    qualification:String,
    occupation:String,
    adhaarCard:String,
    profilePic:String,
    status: { type: Number, immutable:true,default:1 },
}

var ver={
    versionKey:false,
}

const donorSchema=new mongoose.Schema(donorObj,ver);
var donorColRef=mongoose.model("MedicineDonor",donorSchema);

module.exports=donorColRef;