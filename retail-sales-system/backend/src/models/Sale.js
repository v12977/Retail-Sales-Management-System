import mongoose from "mongoose";

const saleSchema = new mongoose.Schema(
  {
    customerID: String,
    customerName: { type: String, required: true },
    phoneNumber: String,
    gender: String,
    age: Number,
    customerRegion: String,
    customerType: String,

    productID: String,
    productName: String,
    brand: String,
    productCategory: String,
    tags: [String],

    quantity: Number,
    pricePerUnit: Number,
    discountPercentage: Number,
    totalAmount: Number,
    finalAmount: Number,

    date: { type: Date },

    paymentMethod: String,
    orderStatus: String,
    deliveryType: String,

    storeID: String,
    storeLocation: String,

    salespersonID: String,
    employeeName: String,
  },
  { timestamps: true }
);

export default mongoose.model("Sale", saleSchema);
