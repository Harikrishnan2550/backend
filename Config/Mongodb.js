import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();  

const mongoURI = process.env.MONGODB_URI;
const databaseName = "shutterbox";  
const Mongodb = async () => {
  try {
    await mongoose.connect(mongoURI, {
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
      dbName: databaseName,   
    });
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);  
  }
};

export default Mongodb;
