import fs from "fs";
import csv from "csv-parser";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getSales = async (req, res) => {
  try {
    const csvFilePath = path.resolve(__dirname, "../data/sales.csv");

    let { page = 1, limit = 10, search = "", sort } = req.query;

    page = Number(page);
    limit = Number(limit);

    const results = [];

    fs.createReadStream(csvFilePath)
      .on("error", (error) => {
        console.error("CSV File Read Error:", error);
        return res.status(500).json({ success: false, message: "CSV File Missing" });
      })
      .pipe(csv())
      .on("data", (row) => {
        results.push(row);
      })
      .on("end", () => {
        // Search support
        if (search) {
          const regex = new RegExp(search, "i");
          results = results.filter(
            (item) =>
              regex.test(item.product_name) ||
              regex.test(item.customer_name)
          );
        }

        // Sorting
        if (sort === "date_desc") {
          results.sort((a, b) => new Date(b.date) - new Date(a.date));
        }

        const total = results.length;
        const start = (page - 1) * limit;
        const paginatedData = results.slice(start, start + limit);

        return res.json({
          success: true,
          total,
          page,
          limit,
          data: paginatedData,
        });
      });
  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
