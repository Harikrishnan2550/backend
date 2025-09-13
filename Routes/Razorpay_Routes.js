// routes/paymentRoutes.js
import express from "express";
import { createOrder } from "../Controllers/payment_Controller.js";

const payment_router = express.Router();

// Route for creating a payment order
payment_router.post("/create-order", createOrder);

export default payment_router;
