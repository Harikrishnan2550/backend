    // import categoryProductModel from "../Models/CategoryProductModel.js";
    // import CounterModel from "../Models/CounterModel.js";
    // import cloudinary from "../Config/cloudinary.js";

    // // Get all category products
    // const getCategoryProduct = async (req, res) => {
    //     try {
    //         const products = await categoryProductModel.find();
    //         res.status(200).json(products);
    //     } catch (error) {
    //         res.status(500).json({ message: "Error fetching products", error });
    //     }
    // };

    // // Add new category product
    // const addCategoryProduct = async (req, res) => {
    //     try {
    //         const { category_category, offer, name, oldPrice, newPrice } = req.body;

    //         // Auto-increment category_id
    //         let counter = await CounterModel.findOneAndUpdate(
    //             { name: "category" },
    //             { $inc: { count: 1 } },
    //             { new: true, upsert: true }
    //         );

    //         let imageUrl = "";
    //         if (req.files && req.files.image) {
    //             const result = await cloudinary.uploader.upload(req.files.image.tempFilePath);
    //             imageUrl = result.secure_url;
    //         }

    //         const newProduct = new categoryProductModel({
    //             category_id: counter.count,
    //             category_category,
    //             image: imageUrl,
    //             offer,
    //             name,
    //             oldPrice,
    //             newPrice
    //         });

    //         await newProduct.save();
    //         res.status(201).json({ message: "Product added successfully", newProduct });
    //     } catch (error) {
    //         res.status(500).json({ message: "Error adding product", error });
    //     }
    // };

    // export { getCategoryProduct, addCategoryProduct };



    import categoryProductModel from "../Models/CategoryProductModel.js";
    import CounterModel from "../Models/CounterModel.js";
    import cloudinary from "../Config/cloudinary.js";

    // Get all category products
    const getCategoryProduct = async (req, res) => {
        try {
            const products = await categoryProductModel.find();
            res.status(200).json(products);
        } catch (error) {
            res.status(500).json({ message: "Error fetching products", error });
        }
    };

    // Get product details by category_id
    const getCategoryProductDetails = async (req, res) => {
        try {
            const { category_id } = req.params;
            const product = await categoryProductModel.findOne({ category_id });

            if (!product) {
                return res.status(404).json({ message: "Product not found" });
            }

            res.status(200).json(product);
        } catch (error) {
            res.status(500).json({ message: "Error fetching product details", error });
        }
    };

    // Add new category product with multiple images
    const addCategoryProduct = async (req, res) => {
        try {
            console.log("Request Body:", req.body);
            console.log("Request Files:", req.files); // Debugging request files

            const { category_category, offer, name, oldPrice, newPrice } = req.body;

            // Auto-increment category_id
            let counter = await CounterModel.findOneAndUpdate(
                { name: "category" },
                { $inc: { count: 1 } },
                { new: true, upsert: true }
            );

            let imageUrls = [];

            // 🛠 Fix: Ensure we correctly access `req.files.image`
            if (req.files && req.files.image) {
                const imagesArray = Array.isArray(req.files.image) ? req.files.image : [req.files.image];

                console.log("Processing Images:", imagesArray); // Debugging processed images

                for (let image of imagesArray) {
                    try {
                        const result = await cloudinary.uploader.upload(image.tempFilePath);
                        console.log("Cloudinary Upload Result:", result.secure_url); // Debugging Cloudinary response
                        imageUrls.push(result.secure_url);
                    } catch (uploadError) {
                        console.error("Cloudinary Upload Error:", uploadError);
                    }
                }
            } else {
                console.log("🚨 No images found in request.");
            }

            const newProduct = new categoryProductModel({
                category_id: counter.count,
                category_category,
                images: imageUrls, // Now correctly storing multiple image URLs
                offer,
                name,
                oldPrice,
                newPrice
            });

            console.log("Saving Product:", newProduct); // Debugging final product object

            await newProduct.save();
            res.status(201).json({ message: "Product added successfully", newProduct });
        } catch (error) {
            console.error("Error adding product:", error);
            res.status(500).json({ message: "Error adding product", error });
        }
    };


    export { getCategoryProduct, getCategoryProductDetails, addCategoryProduct };
