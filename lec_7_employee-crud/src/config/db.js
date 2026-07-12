import  mongoose  from "mongoose"
import dns  from 'node:dns'
dns.setServers(['8.8.8.8','1.1.1.1'])
const connectDB = async ()=>{
    try {
       const uri = "mongodb+srv://mohammadjuneddev_db_user:Databasemongo@cluster1-for-database.mpbvk73.mongodb.net/test-employee"
       await mongoose.connect(uri)
        console.log("connected successfully"); 
    } catch (error) {
        console.log("can't connect to the database" + error.message);
        
        process.exit(1)
    }
}
export default connectDB;