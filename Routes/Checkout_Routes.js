import express from 'express'
import { addCheckout,getCheckout,getSingleCheckout } from '../Controllers/Checkout_controller.js'

const checkoutRouter = express.Router()

checkoutRouter.post('/checkout',addCheckout)
checkoutRouter.get('/checkout',getCheckout)
checkoutRouter.get('/checkout/:id',getSingleCheckout)

export default checkoutRouter