const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  discountPrice: {
    type: Number,
  },
  countInStock: {
    type: Number,
    required: true,
    default: 0,
  },
  sku: {
    type: String,
    required: true,
    unique: true,
  },
  category: {
    type: String,
    required: true,
  },
  brand: {
    type: String,
  },
  sizes: {
    type: [String],
    required: true,
  },
  colors: {
    type: [String],
    required: true,
  },
  collections: {
    type: String,
    required: true,
  },

  material: {
    type: String,
  },
  gender: {
    type: String,
    required: true,
    enum: ["Men", "Women", "Unisex"],
  },
  images: [
    {
      url: {
        type: String,
        required: true,
      },
      altText: {
        type: String
      }
    },
  ],
  isFeatured: {
    type: Boolean,
    default: true,
  },
  isPublished: {
    type: Boolean,
    defalult: false,
  },
  rating: {
    type: Number,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  tags: [String],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  metaTitle: {
    type: String,
  },
  metaDescription: {
    type: String,
  },
  metaKeyWords: {
    type: String,
  },
  dimension: {
    width: Number,
    height: Number,
    length: Number
  },
  weight: Number,
}, {timestaps: true});

module.exports = mongoose.model('Product', productSchema)
