import productModel from "../model/product.model.js"
import mongoose from "mongoose";

export const createProductController = async (req, res) => {
    try {
        const { name, description, brand, category, price, discount, cost, currency, stock } = req.body;

        if (!name || !category || !price || !currency) {
         return   res.status(400).json({
                success: false,
                message: "please provide all required details"
            })
        }

        const newProduct = await productModel.create({
            name,
            description,
            brand,
            category,
            pricing: {
                price,
                discount,
                cost,
                currency
            },
            stock
        })

       return res.status(201).json({
            success: true,
            message: "product created successfully",
            data: newProduct
        })
    } catch (error) {
        console.log("internal error" + error);
        
       return res.status(500).json({
            success: false,
            message: " internal error"
        })
    }

}

export const updateProductController = async (req, res) => {
    try {
        const { pID } = req.params;
        const { name, description, brand, category, price, discount, cost, currency, stock } = req.body;

        if (!name || !category || !price || !currency) {
          return  res.status(400).json({
                success: false,
                message: "please provide all required details"
            })
        }

        const updatedProduct = await productModel.findOneAndUpdate(
            { name: pID },
            {
                name,
                description,
                brand,
                category,
                price,
                discount,
                cost,
                currency,
                stock
            }, {
            new: true,
            runValidators: true
        })

       return res.status(201).json({
            success: true,
            message: "product updated successfully",
            data: updatedProduct
        })
    } catch (error) {
       return res.status(500).json({
            success: false,
            message: " internal error"
        })
    }

}

export const getProductbyIDController = async (req, res) => {
    try {
        const { pID } = req.params;

        if (!pID) {
            res.status(400).json({
                success: false,
                message: "please provide name of product"
            })
        }

        const product = await productModel.findOne({ name: pID })

       return res.status(201).json({
            success: true,
            message: "product fetched successfully",
            data: product
        })
    } catch (error) {
      return  res.status(500).json({
            success: false,
            message: " internal error"
        })
    }

}

export const getProductController = async (req, res) => {
    try {
        const product = await productModel.find()

       return res.status(201).json({
            success: true,
            message: " all products fetched successfully",
            data: product
        })
    } catch (error) {
      return  res.status(500).json({
            success: false,
            message: " internal error"
        })
    }

}


export const deleteProductController = async (req, res) => {
    try {
        const { pID } = req.params;

        if (!pID) {
          return  res.status(400).json({
                success: false,
                message: "please provide name of product"
            })
        }

        const product = await productModel.findOneAndDelete({ name: pID })

       return res.status(201).json({
            success: true,
            message: "product deleted successfully",
        })
    } catch (error) {
       return res.status(500).json({
            success: false,
            message: " internal error"
        })
    }

}