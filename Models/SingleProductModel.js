import mongoose from "mongoose";

const singleproductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  pages: { type: Number, required: true }
});

const singleProductModel = mongoose.model("single-product", singleproductSchema);

export default singleProductModel;
