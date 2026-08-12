const express = require("express");
const { protect, admin } = require("../middleware/authmiddleware");
const Product = require("../models/product");

const router = express.Router();

// path: api/post/product
// access: private => admin
router.post("/", protect, admin, async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      discountPrice,
      countInStock,
      category,
      brand,
      sizes,
      colors,
      collections,
      gender,
      material,
      images,
      isFeatured,
      isPublished,
      tags,
      dimension,
      weight,
      sku,
    } = req.body;

    const product = new Product({
      name,
      description,
      price,
      discountPrice,
      countInStock,
      category,
      brand,
      sizes,
      colors,
      collections,
      gender,
      material,
      images,
      isFeatured,
      isPublished,
      tags,
      dimension,
      weight,
      sku,
      user: req.user._id, // refrence to the admin user who create it
    });

    const createProduct = await product.save();
    res.status(201).json(createProduct);
  } catch (error) {
    console.error(error);
    res.status(500).send("server error");
  }
});

// path: api/post/product/:id
// access: private => admin
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      discountPrice,
      countInStock,
      category,
      brand,
      sizes,
      colors,
      collections,
      gender,
      material,
      images,
      isFeatured,
      isPublished,
      tags,
      dimension,
      weight,
      sku,
    } = req.body;

    // find product by id
    const product = await Product.findById(req.params.id);
    if (product) {
      product.name = name || product.name;
      product.description = description || product.description;
      product.price = price || product.price;
      product.discountPrice = discountPrice || product.discountPrice;
      product.countInStock = countInStock || product.countInStock;
      product.category = category || product.category;
      product.brand = brand || product.brand;
      product.sizes = sizes || product.sizes;
      product.colors = colors || product.colors;
      product.collections = collections || product.collections;
      product.gender = gender || product.gender;
      product.material = material || product.material;
      product.images = images || product.images;
      product.isFeatured =
        isFeatured !== undefined
          ? isFeatured
          : product.isFeatured || product.isFeatured;
      product.isPublished =
        isPublished !== undefined
          ? isPublished
          : product.isPublished || product.isPublished;
      product.tags = tags || product.tags;
      product.dimension = dimension || product.dimension;
      product.weight = weight || product.weight;
      product.sku = sku || product.sku;

      //   save the updated product
      const updatedProduct = await product.save();

      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: "product not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("server error");
  }
});

// path: api/post/product/:id
// access: private => admin
router.delete("/:id", protect, admin, async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    // remove product from DB
    await product.deleteOne();

    res.json({ message: "product deleted successfully." });
  } else {
    res.status(404).json({ massage: "product is not found." });
  }
});

// path: api/post/product
// access: public
router.get("/", async (req, res) => {
  try {
    const {
      collection,
      size,
      color,
      gender,
      minPrice,
      maxPrice,
      sortBy,
      search,
      category,
      material,
      brand,
      limit,
    } = req.query;

    let query = {};

    // filter logic
    if (collection && collection.toLocaleLowerCase() !== "all") {
      query.collection = collection;
    }

    if (category && category.toLocaleLowerCase() !== "all") {
      query.category = category;
    }

    if (material) {
      query.material = { $in: material.split(",") };
    }

    if (brand) {
      query.brand = { $in: brand.split(",") };
    }

    if (size) {
      query.size = { $in: size.split(",") };
    }

    if (color) {
      query.color = { $in: [color] };
    }

    if (gender) {
      query.gender = gender;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (search) {
      query.$or = [{ name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }];
    }

    // sort logic
    let sort = {};
    if (sortBy) {
      switch (sortBy) {
        case "priceAsc":
          sort = { price: 1 };
          break;
        case "priceDesc":
          sort = { price: -1 };
          break;
        case "popularity":
          sort = { rating: -1 };
          break;

        default:
          break;
      }
    }

    // fetch product and aply sorting and limit.
    let product = await Product.find(query)
      .sort(sort)
      .limit(Number(limit) || 0);
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).send("server error");
  }
});


// path: api/post/product/:id
// access: public
router.get('/:id', async (req, res) => {
  
})

module.exports = router;
