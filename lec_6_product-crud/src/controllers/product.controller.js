import ProductModel  from "../models/product.models.js";
import mongoose from "mongoose";

export const createProductContrller = async (req, res) => {
    try {
        const { productName, description, currency, amount, category, imageUrl } = req.body;
        if (!productName || !amount || !currency || !category || !imageUrl) {
          return  res.status(400).json({
                succes: false,
                message: "please enter all the details"
            })
        }
        const newProduct = await ProductModel.create({
            productName,
            description,
            price: {
                currency,
                amount
            },
            category,
            imageUrl
        })

       return res.status(201).json({
            succes: true,
            message: "product created",
            data: newProduct
        })
    } catch (error) {
        console.log("error in product creation " + error);
        return res.status(500).json({
            succes: false,
            message: "server errors"
        })
    }
}

 export const updateProductbyID = async(req,res)=>{
try {
    let {productID} =req.params;
    let { productName, description, currency, amount, category, imageUrl}= req.body;
     const updateproduct = await ProductModel.findByIdAndUpdate(productID , 
        {
            productName, 
            description, 
          price :{  currency, 
            amount, },
            category, 
            imageUrl
        },
        {
            new : true,
            runValidators:true
        }
     )
     return  res.status(200).json({
          succes: true,
            message: "product updated",
            updateddata : updateproduct
     })

} catch (error) {
    console.log("error in product updation " + error);
        return res.status(500).json({
            succes: false,
            message: "server errors"
})
}}


 export const getProduct = async(req,res)=>{
try {
    const allProduct = await ProductModel.find();

    return res.status(200).json({
        succes:true,
        message : "all employee data",
        data : allProduct
    })
    
} catch (error) {
    console.log("error in product updation " + error);
        return res.status(500).json({
            succes: false,
            message: "server errors"
})
}}

 export const getSingletProductbyID = async(req,res)=>{
try {
    const {productID} = req.params;
    const singleProduct = await ProductModel.findById(productID)
 return res.status(200).json({
        succes:true,
        message : "employee fetched",
        data : singleProduct
    })
    
} catch (error) {
    console.log("error in getting product " + error);
        return res.status(500).json({
            succes: false,
            message: "server errors"
})
}}

export const deleteSingletProductbyID = async(req,res)=>{
try {
    const {productID} = req.params;
    const singleProduct = await ProductModel.findByIdAndDelete(productID)


    return res.status(200).json({
        succes:true,
        message : "product deleted",
        data : singleProduct
    })
    
} catch (error) {
    console.log("error in product updation " + error);
        return res.status(500).json({
            succes: false,
            message: "server errors"
})
}}