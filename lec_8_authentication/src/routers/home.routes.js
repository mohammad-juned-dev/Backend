import express from "express"
import authMiddleware from "../middleware/auth.middleware.js"
const router  = express.Router();

router.get("/", authMiddleware,(req,res)=>{
  return  res.status(200).json({
        success : true,
        message : "i am home route"
    })
})

export default router;