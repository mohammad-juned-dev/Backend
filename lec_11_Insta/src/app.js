import express from "express"
import dotenv from "dotenv"
import cookieparser from "cookie-parser"
import authroutes from "./routes/auth.routes.js"




dotenv.config();

const app = express()
app.use(express.json())

app.use(cookieparser())

app.use(cookieparser())
app.use("/api/auth" , authroutes)




export default app;

