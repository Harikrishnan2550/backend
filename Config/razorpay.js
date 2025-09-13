import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

// Create a Razorpay instance
const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,  // From .env
  key_secret: process.env.RAZORPAY_KEY_SECRET,  // From .env
});

export default razorpayInstance;