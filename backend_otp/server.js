// gen otp
// send otp
// verify otp
// allow acess to protected route
//expire
//otp verify->session banta ha 
const express=require("express");
const app=express();
const nodemailer=require("nodemailer")
app.use(express.json());

let otps={};//phone:{otp,expiretime}
let sessions={};//{token:phone}
//for nodemailer
const transporter = nodemailer.createTransport({
  service: "gmail", // Use true for port 465, false for port 587
  auth: {
    user: "rohitsharma63561999@gmail.com",
    pass: "otvp bhry epfy ****",
  },
});
app.post("/send-otp",(req,res)=>{
    const {phone}=req.body;
    if(!phone) return res.status(400).json({error:"Phone Required"});

    const otp=Math.floor(100000*Math.random()*900000);
    const expireAt=Date.now()+2*60*1000;//2 min
    otps[phone]={otp,expireAt};
    

    //twilio //fast 2 msg->indian company

    console.log("OTP sent!");
    res.json({message:"OTP sent"});
});
app.post("/send-otpemail",async(req,res)=>{
    const {email}=req.body;
    if(!email) return res.status(400).json({error:"Email Required"});
    const otp=Math.floor(100000*Math.random()*900000);
    const expireAt=Date.now()+2*60*1000;//2 min
    otps[email]={otp,expireAt};

    await transporter.sendMail(
        {
          from:"OTP Service,gmail acc",
          to:email,
          subject:"OTP code",
          text:"OTP is ${otp}.It expires in 2 mins"
        }
    );

    res.json({message:"OTP sent"});
});
app.post("/verify-otp",(req,res)=>{
    const {phone,otp}=req.body;
    const record=otps[phone];
    if(!record) return res.status(401).json({error:"OTP not found"});

    if(Date.now()>record.expireAt)return res.status(401).json({error:"Expired"});
    if(record.otp!=otp) return res.status(401).json({error:"Invalid"});
    const token=Math.random().toString(36).substring(2);
    sessions[token]=phone;
    delete otps[phone];
    res.json({token});

})
function authenticate(req,res,next){
    const token=req.headers.token;
    if(!token||!sessions[token]) return res.status(401).json({error:"Unauth"});
    req.phone=sessions[token];
    next();
}
app.get("/profile",authenticate,(req,res)=>{
    res.json({
        message:"Logged in successful",
        phone:req.phone
    })
})
app.listen(3000,()=>{
    console.log("OTP 200!")
})
