const {Router} = require("express");
const {userModel, purchaseModel} = require("../db");
const userRouter = Router(); 
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET;
const { userMiddleware } = require("../Middleware/user");

userRouter.post("/signup",async function(req,res){
    const { email, password, firstName, lastName } = req.body;//destructuring req.body
    //adding zod validation
  
    //TODO: hash the password so plaintext password is not stored in db
  try{ 
     const hashedPasswrd = await bcrypt.hash(password,10);
    await userModel.create({
       email: email,
       password: hashedPasswrd,
       firstName: firstName,
       lastName : lastName
    });
  
    res.json({
        message: "Signup succeeded"
    });
} catch(e){
    console.error(e);
    res.status(500).json({
        message: "Signup failed",
        error: e.message
    })
}
})

userRouter.post("/signin",async function(req,res){
    const { email , password} = req.body;
//TODO: ideally paswwords should be hashed, hence you can't compare user provided password and the database password
    const user = await userModel.findOne({
        email: email,
    })
   if(!user){
    return res.status(403).json({message: "Incorrect credentials"});

   }
   const isPasswordValid = await bcrypt.compare(password, user.password);
   if(!isPasswordValid){
    return res.status(403).json({message: "Incorrect credentials"});
   }
  const token = jwt.sign({id: user._id},process.env.JWT_SECRET);
  
  return res.json({token});
});




userRouter.get("/purchases",userMiddleware,async function(req,res){
const userId = req.userId;
const purchases = await purchaseModel.find({
    userId
});
    res.json({
    purchases
    })
})


module.exports = {
    userRouter: userRouter
}