const mongoose = require("mongoose");

// Connects to MongoDB using the URI from .env
const connectDB = async (uri) => {
  await mongoose.connect(uri);
  console.log("MongoDB connected");
};

module.exports = connectDB;
