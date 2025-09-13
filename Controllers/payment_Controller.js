import razorpayInstance from "../Config/razorpay.js";

// Create Order Controller
export const createOrder = async (req, res) => {
  const { amount, currency = "INR" } = req.body;

  // Razorpay order options
  const options = {
    amount: amount * 100,  // Convert to paise (Razorpay expects amount in paise)
    currency,
    receipt: `receipt_${Date.now()}`,
    payment_capture: 1,  // 1 means automatic capture after payment
  };

  try {
    // Create order using Razorpay API
    const order = await razorpayInstance.orders.create(options);

    res.json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};