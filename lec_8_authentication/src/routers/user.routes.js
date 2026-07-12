import express from "express"
import {
    registerController ,loginController
} from "../controllers/user.controllers.js"

import authMiddleware from "../middleware/auth.middleware.js"

const router = express.Router();

router.get("/getMe", authMiddleware, (req,res)=>{
    return res.status(500).json({
      success: false,
      message: "current loggedIn user fetched",
      data : req.user
    });
})

router.post("/register" , registerController)
router.post("/login" , loginController)

export default router;