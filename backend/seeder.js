const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/product");
const User = require("./models/user");
const products = require("./data/products");

dotenv.config();

// connecting to mongoDB
mongoose.connect(process.env.MONGO_URL);

// create a function to seed data
const seedData = async () => {
  try {
    // clear existing data
    await Product.deleteMany();
    await User.deleteMany();

    // create a default admin.
    const createdUser = await User.create({
      name: "Admin User",
      email: "admin@example.com",
      role: "admin",
      password: "123456",
    });

    // assign the default userID to eatch product
    const userId = createdUser._id;

    const sampleProduct = products.map((product) => {
      return { ...product, user: userId };
    });

    // insert the products into the database
    await Product.insertMany(sampleProduct);
    console.log("product data seeded successfully.");
    process.exit();
  } catch (error) {
    console.error("error seeding the data: ", error);
    process.exit(1);
  }
};

seedData()