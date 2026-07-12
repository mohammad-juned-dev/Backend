import mongoose from "mongoose"

const userSchema = mongoose.Schema({
    name :{
        type : String,
        required : [true , "name is requires"],
        trim : true
    },
     email :{
        type : String,
        required : [true , "name is requires"],
        trim : true
    },
     password :{
        type : String,
        minlength : [6 , "minimum 6 characters are required"]
    }
},
{
    timestamps :true
}
);

const userModel = mongoose.model("users" ,userSchema )
export default userModel;