const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Define the Customer schema
const customerSchema = new Schema(
  {
    firstName: String,
    lastName: String,
    email: String,
    mobileNumber: String,
    age: Number,
    country: String,
    gender: String,
  },
  { timestamps: true }
);

// Create and export the Customer model
const Customer = mongoose.model("Customer", customerSchema);

// export the model
module.exports = Customer;
