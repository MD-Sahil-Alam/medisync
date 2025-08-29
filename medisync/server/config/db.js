const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("DB connected");
  } catch (error) {
    console.log("DB ERROR", error);
  }
};
module.exports = connectDb;