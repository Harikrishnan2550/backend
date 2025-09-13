import categoryModel from "../Models/CategoryModel.js";
import cloudinary from "../Config/cloudinary.js";
import CounterModel from "../Models/CounterModel.js"; 

// Get all categories
const GetCategory = async (req, res) => {
    try {
        const categories = await categoryModel.find();
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ message: "Error fetching categories", error: error.message });
    }
};

// Add a new category with Cloudinary image upload
const AddCategory = async (req, res) => {
    try {
        const { category_name, category_category } = req.body;

        if (!req.files || !req.files.category_image) {
            return res.status(400).json({ message: "Image is required" });
        }

        // Upload image to Cloudinary
        const file = req.files.category_image;
        const result = await cloudinary.uploader.upload(file.tempFilePath, {
            folder: "categories",
            use_filename: true,
            unique_filename: false
        });

        // Get next category_id from counter
        const counter = await CounterModel.findOneAndUpdate(
            { name: "category" },
            { $inc: { count: 1 } },
            { new: true, upsert: true }
        );

        const category_id = counter.count;

        // ✅ Store Cloudinary URL
        const newCategory = new categoryModel({
            category_id,
            category_name,
            category_category,
            category_image: result.secure_url, // ✅ Cloudinary Image URL
        });

        await newCategory.save();
        res.status(201).json({ message: "Category added successfully", category: newCategory });
    } catch (error) {
        res.status(500).json({ message: "Error adding category", error: error.message });
    }
};



export { GetCategory, AddCategory };
