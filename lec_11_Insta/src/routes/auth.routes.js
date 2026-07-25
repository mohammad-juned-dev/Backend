import express from "express"
import upload from "../config/multer.js"
import { registerController , logincontroller, deleteuser } from "../controllers/auth.contoller.js";
import authmiddleware from "../midleware/auth.middleware.js";




const router = express.Router();

router.post("/register", upload.single("image"), registerController);

router.post("/login" , logincontroller)

router.delete("/delete" ,authmiddleware ,deleteuser )

export default router;