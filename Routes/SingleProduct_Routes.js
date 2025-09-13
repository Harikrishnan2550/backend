import express from 'express'
import { addproduct,getproduct } from '../Controllers/SingleProduct_controller.js'

const singleproductRoute = express.Router()

singleproductRoute.post('/single-product',addproduct)

singleproductRoute.get('/single-product',getproduct)

export default singleproductRoute