import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("🔥 MongoDB Connected")
    logger.info("🔥 MongoDB Connected");
  } catch (err) {
    console.log("❌ MongoDB connection failed:", err.message)
    logger.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

export default connectDB;
