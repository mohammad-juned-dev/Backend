import mongoose from "mongoose";
import dotenv  from "dotenv";
dotenv.config()

const connectdb = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
    } catch (error) {
        console.log("can't connect mongodb" , error);
        
    }
}

export default connectdb;