import mongoose from 'mongoose';

const ProductModel = new mongoose.Schema({
    title: {type:String, required:true},
    description:{type:String, required:true},
    image:{type:String, required:true},
    price:{type:Number, required:true, min:[1, "Price of product should above 1."]},
    reviews:{type:Number, required:true},
    rating:{type:Number, required:true},
    stockQuantity: {
        type:Number,
        required:true,
        min:[0, "Stock can't be lower then 0"]
    }
});

export default mongoose.model("Product", ProductModel);