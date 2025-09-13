import checkoutModel from "../Models/checkoutModel.js";

// Add a new checkout record
const addCheckout = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      address,
      street,
      city,
      state,
      country,
      pincode,
      phone,
      email,
      additional,
      product_name,
      pages,
      total_amount,
    } = req.body;

    // Validate required fields
    if (
      !first_name ||
      !last_name ||
      !address ||
      !street ||
      !city ||
      !state ||
      !country ||
      !pincode ||
      !phone ||
      !email ||
      !product_name ||
      !pages ||
      !total_amount
    ) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    // Create a new checkout document
    const newCheckout = new checkoutModel({
      first_name,
      last_name,
      address,
      street,
      city,
      state,
      country,
      pincode,
      phone,
      email,
      additional,
      product_name,
      pages,
      total_amount,
    });

    // Save to the database
    await newCheckout.save();
    res.status(201).json({ message: "Checkout added successfully", checkout: newCheckout });
  } catch (error) {
    console.error("Error adding checkout:", error);
    res.status(500).json({ message: "Error adding checkout", error: error.message });
  }
};

// Get all checkout records
const getCheckout = async (req, res) => {
  try {
    const checkouts = await checkoutModel.find();
    res.status(200).json(checkouts);
  } catch (error) {
    console.error("Error fetching checkout records:", error);
    res.status(500).json({ message: "Error fetching checkout records", error: error.message });
  }
};

// ✅ Get a single checkout record by ID
const getSingleCheckout = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the checkout by ID
    const checkout = await checkoutModel.findById(id);

    if (!checkout) {
      return res.status(404).json({ message: "Checkout record not found" });
    }

    res.status(200).json(checkout);
  } catch (error) {
    console.error("Error fetching single checkout record:", error);
    res.status(500).json({ message: "Error fetching checkout record", error: error.message });
  }
};

export { addCheckout, getCheckout, getSingleCheckout };
