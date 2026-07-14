import dotenv from "dotenv"
dotenv.config();
import app from "./src/app.js"
import connectdb from "./src/config/db.js";

connectdb()
let PORT = process.env.port ||4000;

app.listen(PORT , ()=>{
    console.log(`server is running at ${PORT}`);
    
})

