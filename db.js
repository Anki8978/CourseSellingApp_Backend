const mongoose = require('mongoose');
//use dotenv to store the database connection string

const Schema = mongoose.Schema;
const ObjectId= mongoose.Types.ObjectId;

const userSchema = new Schema({
email: {type: String, unique: true},
password: String,
firstName: String,
lastName: String,

});

const adminSchema = new Schema({
email: {type: String, unique: true},
password: String,
firstName: String,
lastName: String,
});

const courseSchema = new Schema({
title: String,
description: String,
price: Number,
imageUrl: String,
createrId: ObjectId
});

const purchaseSchema = new Schema({
    //YOU CAN ADD REFERENCES
userId: ObjectId,
courseId: ObjectId
});

const userModel = mongoose.model("user", userSchema);
const adminModel = mongoose.model("admin", adminSchema);
const courseModel = mongoose.model("course", courseSchema);
const purchaseModel = mongoose.model("purchase", purchaseSchema);

module.exports={
    userModel,
    adminModel,
    courseModel,
    purchaseModel
}
