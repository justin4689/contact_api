const mongoose = require("mongoose");

const connectDB = async () => {
  try { 
const connect = await mongoose.connect(process.env.CONNECTION_STRING);

    console.log("Connected to MongoDB" + connect.connection.host, connect.connection.name);
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
  }
};


module.exports = connectDB;