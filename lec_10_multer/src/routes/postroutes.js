import express from "express"
import postcontroller from "../controllers/postcontroller.js"
import upload from "../config/multer.js"

const router = express.Router()

router.post("/upload-img" ,upload.array("images", 5) , postcontroller)

export default router;