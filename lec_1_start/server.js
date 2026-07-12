const express = require("express")

const app = express()

app.get("/tests",(req,res)=>{
res.send("i am the server dydrdktfluyflyikh")
})


app.listen(3000, ()=>{
console.log("server is running");
})