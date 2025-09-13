import mongoose from "mongoose";

const CategorySchemma = new mongoose.Schema({
    category_id : { type : Number , required : true},
    category_name : { type : String , required : true},
    category_category : { type : String , required : true},
    category_image : { type:String , required : true}
})

const categoryModel = mongoose.model('category',CategorySchemma)

export default categoryModel;