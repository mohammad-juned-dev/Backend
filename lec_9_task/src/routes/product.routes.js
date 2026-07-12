import express from "express"
import {
    createProductController,
    updateProductController,
    getProductbyIDController,
    getProductController,
    deleteProductController
} from "../controller/product.controller.js"

const router =  express.Router();

router.post("/create" , createProductController);
router.patch("/update/:pID" ,updateProductController);
router.get("/:pID" ,getProductbyIDController);
router.get("/" , getProductController);
router.delete("/delete/:pID",deleteProductController );

 export default router;