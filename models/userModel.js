var mongoose =require("mongoose");

var userObj={
    email: {type:String, require:true, index:true,unique:true},
    password:String,
    confirmPassword:String,
    userType:String,
    fullName:String   
}

var ver={
    versionKey: false,
};

const schema=new mongoose.Schema(userObj,ver);
var UsercolRef=mongoose.model("MedicineShare",schema);

module.exports=UsercolRef;