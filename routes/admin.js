const {Router} = require("express");
const { adminModel } = require("../db");
const adminRouter = Router();

//nodemon constantly watches your files

adminRouter.post("/signup",function(req,res){
    res.json({
        message: "you are signed in"
    })
})

adminRouter.post("/signin",function(req,res){
    res.json({
        message: "you are signed in"
    })
})


adminRouter.post("/",function(req,res){
    res.json({
        message: "you are signed in"
    })
})

adminRouter.put("/",function(req,res){
    res.json({
        message: "you are signed in"
    })
})

adminRouter.get("/bulk",function(req,res){
    res.json({
        message: "you are signed in"
    })
})


module.exports = {
    adminRouter: adminRouter
}
