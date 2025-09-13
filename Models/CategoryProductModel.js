import mongoose from "mongoose";

const categoryProductSchemma = new mongoose.Schema({
    category_id : { type : Number , required : true},
    category_category : { type : String , required : true},
    images: { type: [String], required: true },
    offer : { type : Number , required : true},
    name : { type : String , required : true},
    oldPrice : { type : Number , required : true},
    newPrice : { type : Number , required : true}
 })

const categoryProductModel = mongoose.model('category_product',categoryProductSchemma)

export default categoryProductModel;
