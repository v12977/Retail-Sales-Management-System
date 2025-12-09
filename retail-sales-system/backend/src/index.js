import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import mongoose from "mongoose";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8080;

// Database connection
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.log("DB Error:", err));

// Basic route
app.get("/", (req, res) => {
  res.send("Retail Sales Backend Working 🚀");
});
import salesRoutes from "./routes/salesRoutes.js";
app.use("/api/sales", salesRoutes);


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    