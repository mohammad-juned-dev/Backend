const express = require("express");
const app = express()

app.use(express.json());

let arr = [];

app.post("/getdata", (req, res) => {
    let { name, rate, quality } = req.body;

    if (!name || !rate || !quality) {
        res.send({
            message: "please provide all fields"
        })
    }
    arr.push({
        name,
        rate,
        quality
    })
    res.status(200).send({
        message: " data recieved",
        data : arr
    })

})
// app.post("/getdata", (req , res)=>{
//     let a = req.body;
//     res.status(200).json(
//         {
//             data : a,
//             message: "data recieved"
//         }
//     )
// })


app.get("/showdata", (req, res) => {
    res.send(arr)
})

app.listen(3000, () => {
    console.log("server is running");

})