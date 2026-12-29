// config/db.js: connects to MongoDB. Used by app.js and by seed.js
const mongoose = require("mongoose");

async function connectDB() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing. Copy .env.example to .env first.");
    }
    // give up after 5 seconds if MongoDB is not running
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Could not connect to MongoDB: " + error.message);
    process.exit(1);   // 1 = stopped because of an error
  }
}

module.exports = connectDB;
