import express from "express"
import mongoose from "mongoose";
import EmployeeRouters from "./src/routes/Employee.routes.js"

const app = express()
app.use(express.json())

import connectDB from "./src/config/db.js";
connectDB()

import cors from "cors"
app.use(
    cors({
        origin : "https://localhost:5173"
    })
)

app.use("/Employees/api" , EmployeeRouters);


app.listen(3000 , ()=>{
    console.log("server is running");
    
})