var path=require("path");
var donorColRef=require("../models/donorModel");
var availMedicineColRef=require("../models/availmedicineModel");
var donorEquipColRef=require("../models/donorEquipModel");
require("dotenv").config();

var cloudinary= require("cloudinary").v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
})

async function doSaveDonorDetails(req,resp)
{
    let fileName="";
    let adhaarFile="";

    if(req.files.profilePic!=null)
    {
        let path1=path.join(__dirname,"..","uploads",req.files.profilePic.name);
        await req.files.profilePic.mv(path1);

        await cloudinary.uploader.upload(path1).then(function(picUrlResult){
        fileName=picUrlResult.url;   //will give u the url of ur pic on cloudinary server
        console.log(fileName);
        });
        console.log(" Pic File Uploaded Successfullyy");
    }
    if(req.files.adhaarCard!=null)
    {
        let path2=path.join(__dirname,"..","uploads",req.files.adhaarCard.name);
        await req.files.adhaarCard.mv(path2);

        await cloudinary.uploader.upload(path2).then(function(picUrlResult1){
        adhaarFile=picUrlResult1.url;   //will give u the url of ur pic on cloudinary server
        console.log(adhaarFile);
        });
        console.log("Adhaar Card Uploaded Successfullyy");
    }
    else{
    fileName="nopic.jpg";
    adhaarFile="nopic.jpg";
    }
    req.body.profilePic=fileName;
    req.body.adhaarCard=adhaarFile;

    var donorCol=new donorColRef(req.body);

    donorCol.save().then((docu)=>{
        resp.json({status:true, msg:"Donor Details Saved",obj:docu});
    }).catch((err)=>{
        resp.json({status:false,msg:err.message});
    })
}

function doFetchDetails(req,resp)
{
    donorColRef.findOne({emailId:req.body.emailId})
    .then((docu)=>{
        if(docu!=null)
            resp.json({status:true,msg:"Record Found",obj:docu});
        else
        resp.json({status:false,msg:"Details Not Found"});
    })
    .catch((err)=>{
        return resp.json({status:false,msg:err.message});
    });
}

async function doUpdateDonorDetails(req,resp)
{
    let fileName="";
    let adhaarFile="";

    if(req.files && req.files.profilePic)
    {
        let path1=path.join(__dirname,"..","uploads",req.files.profilePic.name);
        req.files.profilePic.mv(path1);

        await cloudinary.uploader.upload(path1).then(function(picUrlResult){
        fileName=picUrlResult.url;   //will give u the url of ur pic on cloudinary server
        console.log(fileName);
        });
        console.log(" Pic File Uploaded Successfullyy");
    }
    if(req.files && req.files.adhaarCard)
    {
        let path2=path.join(__dirname,"..","uploads",req.files.adhaarCard.name);
        req.files.adhaarCard.mv(path2);

        await cloudinary.uploader.upload(path2).then(function(picUrlResult1){
        adhaarFile=picUrlResult1.url;   //will give u the url of ur pic on cloudinary server
        console.log(adhaarFile);
        });
        console.log("Adhaar Card Uploaded Successfullyy");
    }
    else{
        await donorColRef.findOne({emailId:req.body.emailId}).then(function(docu){fileName=docu.profilePic, adhaarFile=docu.adhaarCard}).catch((err)=>{
            resp.send({status:false,msg:"PicURl Error"})
        })
    }

    req.body.profilePic=fileName;

    await donorColRef.updateOne({emailId:req.body.emailId},{$set:req.body}).then((docu)=>{
        resp.json({status:true,msg:"Record Updated",obj:docu});
    }).catch((err)=>{
        resp.json({status:false,msg:err.message});
    })
}

function doSaveMedicine(req,resp)
{
    console.log(req.body);
    var availMedicineColRefObj=new availMedicineColRef(req.body);

    availMedicineColRefObj.save().then((docu)=>{
        resp.json({status:true, msg:"Medicine Listed",obj:docu});
    }).catch((err)=>{
        resp.json({status:false,msg:err.message});
    })
}

function doUpdateMedicineDetails(req,resp)
{
    console.log(req.body);

    availMedicineColRef.updateOne({emailId:req.body.emailId, medicine:req.body.medicine},{$set:req.body}).then((docu)=>{
        resp.json({status:true,msg:"Record Updated",obj:docu});
    }).catch((err)=>{
        resp.json({status:false,msg:err.message});
    })
}

function doFetchMedicineDetails(req,resp)
{
    availMedicineColRef.find({emailId:req.body.emailId})
    .then((docu)=>{
        if(docu.length>0)
            resp.json({status:true,msg:"Record Found",obj:docu});
        else
        resp.json({status:false,msg:"Details Not Found"});
    })
    .catch((err)=>{
        return resp.json({status:false,msg:err.message});
    });
}

function doDeleteMedicine(req,resp)
{
    availMedicineColRef.findOneAndDelete({emailId:req.body.emailId, medicine:req.body.medicine})
    .then((docu)=>{
        if(docu!=null){
            resp.send({status:true,msg:"Record Deleted",obj:docu});
        }
        else{
            resp.send({status:false,msg:"Invalid ID or Password"});
        }
    }).catch((err)=>{
        return resp.send({status:false,msg:err.message});
    })
}

function doUpdateMedicine(req, resp) {
  console.log("Incoming Update:", req.body);

  const { emailId, previousMedicine, medicine, expiry, company, qty } = req.body;

  if (!emailId || !previousMedicine) {
    return resp.json({ status: false, msg: "Missing emailId or previousMedicine" });
  }

  // Prepare update object
  const updates = {};
  if (medicine !== undefined) updates.medicine = medicine;
  if (expiry !== undefined) updates.expiryDate = new Date(expiry); 
  if (company !== undefined) updates.company = company;
  if (qty !== undefined) updates.qty = Number(qty);

  if (Object.keys(updates).length === 0) {
    return resp.json({ status: false, msg: "No changes provided to update" });
  }

  availMedicineColRef
    .updateOne(
      { emailId: emailId, medicine: previousMedicine },
      { $set: updates }
    )
    .then((docu) => {
      if (docu.matchedCount > 0) {
        if (docu.modifiedCount > 0) {
          resp.json({ status: true, msg: "Record Updated Successfully", obj: docu });
        } else {
          resp.json({ status: false, msg: "Record found but no fields were modified", obj: docu });
        }
      } else {
        resp.json({ status: false, msg: "No matching medicine found with provided emailId and medicine name" });
      }
    })
    .catch((err) => {
      console.error("Error updating medicine:", err);
      resp.json({ status: false, msg: err.message });
    });
}



async function doSaveEquipDonateDetails(req,resp)
{
    let equipFile="";

    if(req.files.image!=null){
        let path3=path.join(__dirname,"..","uploads",req.files.image.name);
        req.files.image.mv(path3);

        await cloudinary.uploader.upload(path3).then(function(picUrlRes){
            equipFile=picUrlRes.url;   //will give u the url of ur pic on cloudinary server
            console.log(equipFile);
            });
            console.log("Equipemnt File Uploaded Successfullyy");
    }
    else
    equipFile="nopic.jpg";

    req.body.image=equipFile;

    console.log(req.body);
    var donorEuipColRefObj=new donorEquipColRef(req.body);

    donorEuipColRefObj.save().then((docu)=>{
        resp.json({status:true,msg:"Equipment Details Listed",obj:docu});
    }).catch((err)=>{
        resp.json({status:false,msg:err.message});
    })

}

async function doUpdateEquipDonateDetails(req,resp)
{
    let equipFile="";

    if(req.files && req.files.image){
        let path3=path.join(__dirname,"..","uploads",req.files.image.name);
        req.files.image.mv(path3);

        await cloudinary.uploader.upload(path3).then(function(picUrlRes){
            equipFile=picUrlRes.url;   //will give u the url of ur pic on cloudinary server
            console.log(equipFile);
            });
            console.log("Equipemnt File Uploaded Successfullyy");
    }
    else
         {
            await donorEquipColRef.findOne({donorEmail:req.body.donorEmail, equipmentName:req.body.equipmentName}).then(function(docu){equipFile=docu.image; }).catch((err)=>{
                  resp.send({status:false,msg:"PicUrl Error"})
            })
         }

    req.body.image=equipFile;

    await donorEquipColRef.updateOne({donorEmail:req.body.donorEmail},{$set:req.body}).then((docu)=>{
               resp.json({status:true,msg:"Record Updated",obj:docu});           
         }).catch((err)=>{
            resp.json({status:false,msg:err.message});
         })
}

function doFetchEquipDetails(req,resp)
{
    donorEquipColRef.findOne({donorEmail:req.body.donorEmail})
      .then((docu) => {
         if(docu!=null)
            resp.json({status:true,msg:"Record Found",obj:docu});  
         else
               resp.json({status:false,msg:"Details Not Found"});  
      })
      .catch((err) => {
        return resp.json({ status: false, msg: err.message });
      });   
}

module.exports={doSaveDonorDetails,doFetchDetails,doUpdateDonorDetails,doSaveMedicine,doUpdateMedicineDetails,doFetchMedicineDetails,doDeleteMedicine,doUpdateMedicine,doSaveEquipDonateDetails,doUpdateEquipDonateDetails,doFetchEquipDetails};