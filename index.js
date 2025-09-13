import express from "express";
import Mongodb from "./Config/Mongodb.js";
import cors from "cors";
import fileUpload from "express-fileupload";
import path from "path";
import { fileURLToPath } from "url";

import Category_Routes from "./Routes/Category_Routes.js";
import categoryProduct_route from "./Routes/CategoryProduct_routes.js";
import singleproductRoute from "./Routes/SingleProduct_Routes.js";
import checkoutRouter from "./Routes/Checkout_Routes.js";
import signupRoute from "./Routes/Signup_Routes.js";
import payment_router from "./Routes/Razorpay_Routes.js";

// Setup __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = 4000;
const app = express();

// Connect to MongoDB
Mongodb();

// Middleware setup
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable file upload
app.use(fileUpload({ useTempFiles: true, tempFileDir: "/tmp/" }));

// API Routes
app.use("/api", Category_Routes);
app.use("/api", categoryProduct_route);
app.use("/api", singleproductRoute);
app.use("/api", checkoutRouter);
app.use("/api", signupRoute);
app.use("/api/payment", payment_router);

// ✅ Serve React frontend
app.use(express.static(path.join(__dirname, "client/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client/build", "index.html"));
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});



// import express from "express";
// import Mongodb from "./Config/Mongodb.js";
// import cors from "cors";
// import fileUpload from "express-fileupload";
// import Category_Routes from "./Routes/Category_Routes.js";
// import categoryProduct_route from "./Routes/CategoryProduct_routes.js";
// import singleproductRoute from "./Routes/SingleProduct_Routes.js";
// import checkoutRouter from "./Routes/Checkout_Routes.js";
// import signupRoute from "./Routes/Signup_Routes.js";
// import payment_router from "./Routes/Razorpay_Routes.js";

// // Define the port
// const port = 4000;
// const app = express();

// // Connect to MongoDB
// Mongodb();

// // Middleware setup
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Enable file upload
// app.use(fileUpload({ useTempFiles: true, tempFileDir: "/tmp/" }));

// // API Routes
// app.use("/api", Category_Routes);
// app.use("/api", categoryProduct_route);
// app.use("/api", singleproductRoute);
// app.use("/api",checkoutRouter)
// app.use("/api",signupRoute)
// app.use("/api/payment",payment_router)

// // Start the server
// app.listen(port, () => {
//     console.log(`Server running on port ${port}`);
// });
