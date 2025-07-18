const {Router} = require("express");
const courseRouter = Router();


    courseRouter.get("/preview",function(req,res){
    res.json({
        message: "you are signed in"
    })
})
courseRouter.post("/purchase",function(req,res){
    res.json({
        message: "you are signed in"
    })
})

module.exports = {
    courseRouter: courseRouter
}
