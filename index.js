const express = require('express');
const mongoose = require('mongoose');
const app = express()
const{userRouter} = require("./routes/user");
const{courseRouter} = require("./routes/course");
const {adminRouter} = require("./routes/admin");
app.use(express.json());


//all the routes atarting from /user is handled by userRouter
app.use("/api/v1/user",userRouter);
app.use("/api/v1/admin",adminRouter)
app.use("/api/v1/course",courseRouter);




async function main(){
    //environment file
    //using a string here is bad use dotenv
await mongoose.connect("mongodb+srv://ankitasinghh:ALsezAaazeBNA90J@cluster0.yld2irz.mongodb.net/coursera-app")
app.listen(3000); 
console.log("listening on port 3000") }
main()