import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL!;

if (!MONGODB_URL) {
  throw new Error("Please define MONGODB_URL in .env");
}

// Global cache (important for Next.js hot reload)npm
// GLOBAL is a Node.js global variable that can be used to store data across module reloads and its life span is the entire runtime of the application. This is particularly useful in development environments like Next.js where modules can be reloaded frequently, allowing you to maintain a single instance of the database connection across reloads.

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn) {
    console.log("Using existing database connection");
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URL)
      .then((mongoose) => mongoose.connection);
  }
  try {
    cached.conn = await cached.promise;
    console.log("New database connection established");
    return cached.conn;
  } catch (e) {
    cached.promise = null;
    throw e;
  }
};

export default connectDB;
