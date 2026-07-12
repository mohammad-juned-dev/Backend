import express  from "express"
import mongoose  from "mongoose"
const app = express()
import ProductRoutes  from "./src/routes/product.routes.js"
import cors  from "cors"
app.use(express.json())

import connectDB from "./src/config/db.js"
connectDB();

app.use(
    cors({
        origin: "https://localhost:5173"
    })
)

app.use("/api/product" , ProductRoutes);

app.listen(3000 , ()=>{
    console.log("server is running on port 3000");
})