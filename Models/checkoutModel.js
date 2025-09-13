import mongoose from "mongoose";

const checkoutSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  address: { type: String, required: true },
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
  pincode: { type: Number, required: true },
  phone: { type: Number, required: true },
  email: { type: String, required: true },
  additional: { type: String },
  product_name: { type: String, required: true },
  pages: { type: Number, required: true },
  total_amount: { type: Number, required: true },
});

const checkoutModel = mongoose.model("checkout", checkoutSchema);

export default checkoutModel;
