import mongoose from "mongoose";
import dns  from 'node:dns'
dns.setServers(['8.8.8.8','1.1.1.1'])
const connectDB = async ()=>{
    try {
        const uri = "mongodb+srv://mohammadjuneddev_db_user:Databasemongo@cluster1-for-database.mpbvk73.mongodb.net/test-product-task"
        await mongoose.connect(uri)
        console.log("server connected");       
    } catch (error) {
        console.log("error in database connection " + error);
        process.exit(1)
        
    }
}
export default connectDB;