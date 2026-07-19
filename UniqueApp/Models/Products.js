const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  image: { type: String,  required: true, default: ""  // Default image path, it can be set to an empty string if not provided initially
  },
  category: { type: String, required: true, trim: true, },
  createdAt: { type: Date, default: Date.now }
});

// Ensure that the product name is unique in the collection
productSchema.index({ name: 1 }, { unique: true });

module.exports = mongoose.model("Product", productSchema);


/* const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  image: { type: String },
  category: {
    type: String,
    required: true,
    trim: true,

  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", productSchema);
 */

// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   price: { type: Number, required: true },
//   description: { type: String },
//   image: { type: String },

//   // Free-form category field (still required)
//   category: {
//     type: String,
//     required: true,
//     trim: true,       // Removes extra spaces
//     lowercase: true   // Standardizes category format (e.g. "Books" → "books")
//   },

//   createdAt: { type: Date, default: Date.now }
// });

// export default mongoose.model("Product", productSchema);
