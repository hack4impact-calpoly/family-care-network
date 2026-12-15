import mongoose from "mongoose";

let connection: typeof mongoose;

/**
 
 * Call this function before all api routes
 * @returns {Promise<typeof mongoose>}
 */
const connectDB = async () => {
  const url = process.env.MONGO_URI;

  if (!url) {
    throw new Error("MONGO_URI is missing. Set it to .env.local");
  }

  if (!connection) {
    connection = await mongoose.connect(url);
  }

  return connection;
};

export default connectDB;
