import express from "express"
import {upload} from "../config/multer.js"
import { registerController } from "../controllers/auth.contoller.js";

const router = express.Router();

router.post("/register",upload.single("image"), registerController);

export default router;