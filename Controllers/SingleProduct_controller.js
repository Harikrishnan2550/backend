// import singleProductModel from "../Models/SingleProductModel.js";
// import CounterModel from "../Models/CounterModel.js";

// const addproduct = async (req, res) => {
//     try {
//       const { name, price, pages } = req.body;
  
//       // Validate required fields
//       if (!name || !price || !pages) {
//         return res.status(400).json({ message: "All fields are required" });
//       }
  
//       // Auto-increment category_id using CounterModel
//       let counter = await CounterModel.findOneAndUpdate(
//         { name: "product_counter" }, // More descriptive name
//         { $inc: { count: 1 } },
//         { new: true, upsert: true }
//       );
  
//       // Create a new product with auto-incremented category_id
//       const newProduct = new singleProductModel({
//         category_id: counter.count,
//         name,
//         price,
//         pages,
//       });
  
//       // Save the product to the database
//       await newProduct.save();
//       res.status(201).json({ message: "Product added successfully", product: newProduct });
//     } catch (error) {
//       console.error("Error adding product:", error);
//       res.status(500).json({ message: "Error adding product", error: error.message });
//     }
//   };
  
//   // Get all products
//   const getproduct = async (req, res) => {
//     try {
//       const products = await singleProductModel.find();
//       res.status(200).json(products);
//     } catch (error) {
//       console.error("Error fetching products:", error);
//       res.status(500).json({ message: "Error fetching products", error: error.message });
//     }
//   };

// export {getproduct,addproduct}




import singleProductModel from "../Models/SingleProductModel.js";

// Add product without category_id
const addproduct = async (req, res) => {
  try {
    const { name, price, pages } = req.body;

    // Validate required fields
    if (!name || !price || !pages) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create a new product without category_id
    const newProduct = new singleProductModel({
      name,
      price,
      pages,
    });

    // Save the product to the database
    await newProduct.save();
    res.status(201).json({ message: "Product added successfully", product: newProduct });
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ message: "Error adding product", error: error.message });
  }
};

// Get all products
const getproduct = async (req, res) => {
  try {
    const products = await singleProductModel.find();
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Error fetching products", error: error.message });
  }
};

export { getproduct, addproduct };
