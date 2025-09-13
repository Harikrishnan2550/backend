import mongoose from "mongoose";

const CounterSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true }, // e.g., "category"
    count: { type: Number, default: 0 } // Counter starts from 0
});

const CounterModel = mongoose.model("Counter", CounterSchema);

export default CounterModel;
