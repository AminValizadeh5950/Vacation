const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRouter = require("./routes/userRoute");
const productRoute = require('./routes/productRoute')

const app = express();
app.use(express.json());
app.use(cors());

// set port
dotenv.config();
const PORT = process.env.PORT || 3000;

// connect mongoDB
connectDB();

app.get("/", (req, res) => {
  res.send("welcome to API");
});

// API routes
app.use("/api/users", userRouter);
app.use("/api/product", productRoute);


app.listen(PORT, () => {
  console.log(`server is running on port  http://localhost:${PORT}`);
});
