var express=require("express");
let mongoose = require("mongoose");
var fileuploader=require("express-fileupload");
var userRoute=require("./routes/userRoute");
var donorRoute=require("./routes/donorRoute");
var needyRoute=require("./routes/needyRoute");
const cors=require("cors");

var dotenv=require("dotenv");
var env=dotenv.config();

var app=express();
app.use(fileuploader());
app.use(cors());

app.use(express.json());

app.listen(process.env.PORT, ()=>{
    console.log(`Server Started at ${process.env.PORT}`);
})

let mongodbAtlasUrl=process.env.MONGODB_URI;
mongoose.connect(mongodbAtlasUrl).then(()=>{
    console.log("Connected");
})
.catch((err)=>{
    console.log(err.message);
});

app.use(express.urlencoded(true));
app.use("/user",userRoute);
app.use("/donor",donorRoute);
app.use("/needy",needyRoute);

app.use("/",(req,resp)=>
    {
        resp.send("Welcome");
})