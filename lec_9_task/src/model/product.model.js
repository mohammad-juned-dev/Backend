import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "name of product required"],
            trim: true
        },
        description: {
            type: String,
            trim: true
        },
        brand: {
            type: String,
            trim: true
        },
        category: {
            type: String,
            required: [true, "category of product required"],
            trim: true
        },
        pricing: {
            price: {
                type: Number,
                required: [true, "price of product required"],
            },
            discount: {
                type: Number,
            },
            cost: {
                type: Number,
            },
            currency: {
                type: String,
                required: [true, "currency is required"],
            },
        },
        stock: {
            type: Number
        }

    },{
        timestamps : true
    }
);

const productModel = mongoose.model( "product", productSchema)
export default productModel;