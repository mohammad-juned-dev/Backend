import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    username : {
        required : [true , "username is required"],
        type : String,
        trim : true,
        unique : true
    },
     fullname : {
        required : [true , "fulname is required"],
        type : String,
        trim : true,
        unique : true
    },
     email : {
        required : [true , "email is required"],
        type : String,
        trim : true,
        unique : true
    },
 password : {
        required : [true , "password is required"],
        type : String,
        minlength : 8,
        unique : true
    },
     phone : {
        required : [true , "password is required"],
        type : String,
        minlength : 10,
        maxlength : 10,
        unique : true
    },
    followeers :[
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "users"
        }
    ],
     following :[
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "users"
        }
    ],
    comments :[
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "comments"
        }
    ],
     stories :[
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "stories"
        }
    ],
    bio :{
        type : String
    },
    




})