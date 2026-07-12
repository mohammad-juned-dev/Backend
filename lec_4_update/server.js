const express = require("express");
const app = express();
app.use(express.json());

const GanjaArr = [
    {
        name: "lit",
        quality: "ok",
        rate: 450
    },
    {
        name: "gate",
        quality: "high",
        rate: 4554
    },
    {
        name: "neet",
        quality: "high",
        rate: 4504
    },
    {
        name: "jee",
        quality: "high",
        rate: 4784
    },
    {
        name: "upsc",
        quality: "high",
        rate: 5540
    },
]

app.post("/add_data", (req, res) => {
    try {
        let { name, quality, rate } = req.body;

        if (!name || !quality || !rate) {
           return res.send({
                message: " please send complete data",
                success: false
            });
        }
        GanjaArr.push({
            name,
            quality,
            rate
        })
        return res.status(200).json({
            message: " data recieved successfully",
            success: true,
            data: { name , quality , rate},
            complete_data : GanjaArr

        })
    } catch (error) {
       return res.status(500).json({
            message: " internal server error ",
            success: false

        });
    }
});
app.patch("/update_data/:id",(req,res)=>{
let {id}= req.params;
let {namee} = req.body;

if(!namee){
    res.status(402).json({
        message: "send the complete data",
        success :false
    })
}
let updatedata = GanjaArr.find((elem)=> elem.name ===id)

if(!updatedata){
    return res.status(404).json({
        success:false,
        message :"data to be updated is not present in the database"
    })
}
updatedata.name = namee;
return res.status(200).json({
    message:"data is updated",
    success:true,
    complete_data : GanjaArr
});
});

app.get("/showdata", (req, res) => {
    res.send(GanjaArr)
})
app.listen(5000, () => {
    console.log("server is running");
})