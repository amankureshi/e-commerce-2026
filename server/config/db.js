import mongoose from "mongoose";

let cachedConnection = null;

const connectDB = async () => {
  if (cachedConnection && mongoose.connection.readyState === 1) {
    return cachedConnection;
  }

  try {
    cachedConnection = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
    return cachedConnection;
  } catch (error) {
    cachedConnection = null;
    console.error("MongoDB Connection Error:", error.message);
    throw error;
  }
};

export default connectDB;
