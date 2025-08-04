const {Router} = require("express");
const { purchaseModel, courseModel } = require("../db");
const courseRouter = Router();
const { userMiddleware } = require("../Middleware/user");


    courseRouter.get("/preview",async function(req,res){
        const courses = await courseModel.find({})
    res.json({
        courses
    })
})
courseRouter.post("/purchase",userMiddleware,async function(req,res){
    const userId = req.userId;
    const courseId = req.body.courseId;
//should check that the user has actually paid the price
    await purchaseModel.create({
        userId,
        courseId
    })
    res.json({
        message: "you have succesfully bought the course"
    })
})

module.exports = {
    courseRouter: courseRouter
}
