const mongoose = require("mongoose")

const connectDB = async () => {
    try {
        mongoose.connect(process.env.MONGO_URL)
        console.log("mongoDB connected successfully")
    } catch(err) {
        console.error('mongoDB connection faild', err)
        process.exit(1)
    }
}

module.exports = connectDB