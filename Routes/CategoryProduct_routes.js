import express from "express"
import { getCategoryProduct,addCategoryProduct ,getCategoryProductDetails } from "../Controllers/Categoryproduct_controller.js"

const categoryProduct_route = express.Router()

// User get method 

categoryProduct_route.get("/category_product",getCategoryProduct)
categoryProduct_route.get("/category-products/:category_id", getCategoryProductDetails);

// admin post method

categoryProduct_route.post("/category_product",addCategoryProduct )


export default categoryProduct_route