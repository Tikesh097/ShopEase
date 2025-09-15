const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    discountPrice: { type: Number, required: true },
    countInStock: { type: Number, required: true, default: 0 },
    sku: { type: String, unique: true, required: true, trim: true },
    category: { type: String, required: true },
    brand: { type: String },
    sizes: { type: [String], required: true, default: [] },
    colors: { type: [String], required: true, default: [] },
    collections: { type: String, required: true },
    material: { type: String },
    gender: { type: String, enum: ["Men", "Women", "Unisex"] },
    images: [
      { url: { type: String, required: true }, altText: { type: String } },
    ],
    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: false },
    rating: { type: Number, default: 0 },
    numberReviews: { type: Number, default: 0 },
    tags: { type: [String], default: [] },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    metaTitle: { type: String },
    metaDescription: { type: String },
    metakeywords: { type: String },
    dimensions: { length: Number, width: Number, height: Number },
    weight: Number,
  },
  { timestamps: true }
);

// Optional indexes for faster queries
productSchema.index({ category: 1 });
productSchema.index({ collections: 1 });
productSchema.index({ brand: 1 });

module.exports = mongoose.model("Product", productSchema);
