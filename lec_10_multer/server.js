import express from "express"
import doteenv from "dotenv"
doteenv.config()

import postrouter from "./src/routes/postroutes.js"
import cors from "cors"

const app = express();
app.use(express());

app.use(
    cors({
origin : "http://loocalhost:5173"
    })
)

app.use("/api/post" ,postrouter )

let PORT = process.env.PORT || 4000

app.listen(PORT , ()=>{
    console.log(`server is runnibg is at ${PORT}`);
    
})

