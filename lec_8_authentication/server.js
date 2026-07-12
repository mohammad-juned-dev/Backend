import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import coookieparser from "cookie-parser"
import connectdb from "./src/config/db.js"
import userRoutes from "./src/routers/user.routes.js"
import homeRoutes from "./src/routers/home.routes.js"

const app = express()
app.use(express.json())
app.use(coookieparser());
connectdb()

app.use(
    cors({
        origin : "http://localhost:5173",
        credentials :true
    })
)
app.use("/api/auth" , userRoutes)
app.use("api/home" , homeRoutes)

app.listen(3000 , ()=>{
    console.log("server is running");
})