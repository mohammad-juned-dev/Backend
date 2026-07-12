const express = require("express")
const app = express()
app.use(express.json())

const { default: mongoose } = require("mongoose")
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const UserModel = require("./models/user.model")


const connectDB = async () => {
    try {
        const uri = "mongodb+srv://mohammadjuneddev_db_user:Databasemongo@cluster1-for-database.mpbvk73.mongodb.net/test"
        await mongoose.connect(uri)
        console.log("successfully connected to database");

    } catch (error) {
        console.error("can't connect to database" + error.message);
        process.exit(1)
    }
}
connectDB()


app.get("/get", (req, res) => {
    res.send("get api called");
    console.log("get api called");
})

app.post("/create", async (req, res) => {
    const { name, email, mobile, password, gender } = req.body;

    if (!name || !email || !mobile || !password || !gender) {
        res.status(404).jason({
            success: false,
            message: " enter complete info.."
        })
    }

     const newUser = await UserModel.create({
            name,
            email,
            mobile,
            password,
            gender
        })
        
        return res.status(201).json({
            success: true,
            message: "data created successfylly",
            data : newUser
        })
})

app.get("/data-saved", async(req,res)=>{
    try {
        const data = await UserModel.find();
        res.status(200).json(data)
    } catch (error) {
        res.status(500).send(error.message)
    }
})



app.listen(3000, () => {
    console.log("server is running");
})