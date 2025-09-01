var UsercolRef=require("../models/userModel");
var transporter=require("../utils/mailer");
const { sendSignupMail } = require('../utils/mailSignup'); 
var jwt=require("jsonwebtoken");

function doSignup(req,resp)
{
    console.log(req.body);
    var userColRefObj=new UsercolRef(req.body);

    userColRefObj.save().then((docu)=>{
        sendSignupMail(userColRefObj.email, userColRefObj.fullName)
        .then(() => console.log("Signup email sent successfully"))
        .catch(err => console.error("Failed to send signup email:", err));
        

        let jtoken=jwt.sign({email:req.body.email},process.env.SEC_KEY,{expiresIn:"7h"});
        resp.json({status:true,msg:"Record Saved",obj:docu,token:jtoken});
    }).catch((err)=>{
        resp.json({status:false,msg:err.message});
    })
}

function doLogin(req,resp)
{
    UsercolRef.findOne({email: req.body.email, password:req.body.password})
    .then((docu)=>{
        if(docu!=null)
        {
            let jtoken=jwt.sign({email:docu.email,fullName:docu.fullName},process.env.SEC_KEY,{expiresIn:"7h"});
            
            resp.json({status:true,msg:"Login Successful",obj:docu,token: jtoken});
        }
        else
            resp.json({status:false,msg:"Invalid Id or Password"});    
    })
    .catch((err)=>{
        return resp.json({status:false,msg:err.message});
    });
}

async function forgotPassword(req,resp)
{
    const {email}=req.body;

    try{
        const user=await UsercolRef.findOne({ email })
        
        if (!user) {
      return resp.json({ status: false, msg: "User not found with this email." });
    }

    const mailOptions = {
      from: '"MediCare Share" ab2004bansal@gmail.com',
      to: email,
      subject: "Your Password",
      text: `Hi ${user.fullName},\n\nHere is your password: ${user.password}\n\nPlease keep it secure.`,
    };

    await transporter.sendMail(mailOptions);

    resp.json({ status: true, msg: "Password sent to your email." });
    }catch (err) {
    resp.json({ status: false, msg: "Error sending email", error: err.message });
  }
}

async function updatePassword(req, resp) {
  try {
    const { email, oldPassword, newPassword, confirmPassword } = req.body;

    // 1. Check if all fields are provided
    if (!email || !oldPassword || !newPassword || !confirmPassword) {
      return resp.json({ status: false, msg: "All fields are required." });
    }

    // 2. Check if new password and confirm password match
    if (newPassword !== confirmPassword) {
      return resp.json({ status: false, msg: "New password and confirm password do not match." });
    }

    // 3. Find user
    const user = await UsercolRef.findOne({ email });

    if (!user) {
      return resp.json({ status: false, msg: "User not found." });
    }

    // 4. Verify old password
    if (user.password !== oldPassword) {
      return resp.json({ status: false, msg: "Old password is incorrect." });
    }

    // 5. Update with new password
    user.password = newPassword;
    await user.save();

    return resp.json({ status: true, msg: "Password updated successfully." });

  } catch (err) {
    console.error("Update Password Error:", err);
    return resp.json({ status: false, msg: "Something went wrong", error: err.message });
  }
}

module.exports={doSignup,doLogin,forgotPassword,updatePassword};
