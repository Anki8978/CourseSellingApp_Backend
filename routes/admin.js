const {Router} = require("express");
const { adminModel, courseModel } = require("../db");
const adminRouter = Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { adminMiddleware } = require("../Middleware/admin");
const { de } = require("zod/v4/locales");
const course = require("./course");
require("dotenv").config();
const JWT_SECRET_ADMIN = process.env.JWT_SECRET_ADMIN;

//nodemon constantly watches your files

adminRouter.post("/signup",async function(req,res){
     const { email, password, firstName, lastName } = req.body;//destructuring req.body
        //adding zod validation
      
        //TODO: hash the password so plaintext password is not stored in db
      try{ 
         const hashedPasswrd = await bcrypt.hash(password,10);
        await adminModel.create({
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

adminRouter.post("/signin",async function(req,res){
     const { email , password} = req.body;
//TODO: ideally paswwords should be hashed, hence you can't compare admin provided password and the database password
    const admin = await adminModel.findOne({
        email: email,
    })
   if( !admin){
    return res.status(403).json({message: "Incorrect credentials"});

   }
   const isPasswordValid = await bcrypt.compare(password, admin.password);
   if(!isPasswordValid){
    return res.status(403).json({message: "Incorrect credentials"});
   }
  const token = jwt.sign({id: admin._id},process.env.JWT_SECRET_ADMIN);
  
  return res.json({token});
})


adminRouter.post("/course",adminMiddleware,async function(req,res){
  const adminId = req.userId;
//creating a web  3 saas in 6 hours
  const{ title, description, imageUrl,price } = req.body;
 const course= await courseModel.create({
    title: title,
    description: description,
    imageUrl: imageUrl,
    price: price,
    createrId: adminId
  })
    res.json({
        message: "course created",
        courseId: course._id
    })
})

adminRouter.put("/course",adminMiddleware,async function(req,res){
    const adminId= req.userId;

    const { title, description, imageUrl, price} = req.body;



    const course = await courseModel.updateOne({
        _id: courseId,
        createrId: adminId
    },
        {
        title: title,
        description: description,
        imageUrl: price,
        createrId: adminId
    })
    res.json({
        message: "course update",
        courseId: course._id
    })

})

adminRouter.get("/course/bulk",adminMiddleware,async function(req,res){
    const adminId = req.userId;
    const courses = await courseModel.find({
  createrId:adminId
    });
    res.json({
        message: "",
        courses: course._id
    })
})


module.exports = {
    adminRouter: adminRouter
}
