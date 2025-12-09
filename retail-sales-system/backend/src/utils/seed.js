import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import csv from "csv-parser";
import Sale from "../models/Sale.js";

dotenv.config();

const BATCH_SIZE = 2000;     
const LIMIT = 10000;         // << INSERT ONLY 10,000 ROWS

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("DB Connection Error:", err);
    process.exit(1);
  }
};

const seedSales = async () => {
  console.log("Clearing old data...");
  await Sale.deleteMany();

  let batch = [];
  let count = 0;

  console.log("Reading CSV...");

  const stream = fs.createReadStream("data/sales.csv").pipe(csv());

  stream.on("data", async (row) => {
    if (count >= LIMIT) {
      stream.destroy(); // STOP reading CSV
      return;
    }

    stream.pause();

    const doc = {
      customerID: row["Customer ID"],
      customerName: row["Customer Name"],
      phoneNumber: row["Phone Number"],
      gender: row["Gender"],
      age: Number(row["Age"]),
      customerRegion: row["Customer Region"],
      customerType: row["Customer Type"],

      productID: row["Product ID"],
      productName: row["Product Name"],
      brand: row["Brand"],
      productCategory: row["Product Category"],
      tags: row["Tags"] ? row["Tags"].split(",").map(t => t.trim()) : [],

      quantity: Number(row["Quantity"]),
      pricePerUnit: Number(row["Price per Unit"]),
      discountPercentage: Number(row["Discount Percentage"]),
      totalAmount: Number(row["Total Amount"]),
      finalAmount: Number(row["Final Amount"]),

      date: row["Date"] ? new Date(row["Date"]) : null,

      paymentMethod: row["Payment Method"],
      orderStatus: row["Order Status"],
      deliveryType: row["Delivery Type"],

      storeID: row["Store ID"],
      storeLocation: row["Store Location"],
      salespersonID: row["Salesperson ID"],
      employeeName: row["Employee Name"],
    };

    batch.push(doc);
    count++;

    if (batch.length >= BATCH_SIZE) {
      await Sale.insertMany(batch, { ordered: false });
      console.log(`Inserted: ${count}`);
      batch = [];
    }

    stream.resume();
  });

  stream.on("close", async () => {
    if (batch.length) {
      await Sale.insertMany(batch, { ordered: false });
    }

    console.log(`🎉 Import Completed! Total inserted = ${count}`);
    process.exit();
  });

  stream.on("error", (err) => {
    console.error("Stream Error:", err);
    process.exit(1);
  });
};

connectDB().then(seedSales);
