import express  from "express"
import {
    createProductContrller,
    updateProductbyID,
    getProduct,
    getSingletProductbyID,
  deleteSingletProductbyID
}from "../controllers/product.controller.js"

const router = express.Router()

router.post("/create" , createProductContrller );
router.patch("/update/:productID" ,updateProductbyID )
router.get("/",getProduct);
router.get("/:productID" , getSingletProductbyID);
router.delete("/delete/:productID" ,deleteSingletProductbyID )

export default router;