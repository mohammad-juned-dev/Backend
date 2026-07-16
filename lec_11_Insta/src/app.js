import express from "express"
import dotenv from "dotenv"
import cookieparser from "cookie-parser"

dotenv.config();

const app = express()
app.use(express.json())

app.use(cookieparser())
export default app;