import express from "express";
import Sale from "../models/Sale.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      region,
      gender,
      category,
      tags,
      sortBy = "date",
      order = "desc",
      startDate,
      endDate,
    } = req.query;

    const query = {};

    // SEARCH FILTER
    if (search) {
      query.$or = [
        { customerName: { $regex: search, $options: "i" } },
        { phoneNumber: { $regex: search, $options: "i" } },
      ];
    }

    // IGNORE PLACEHOLDER VALUES COMING FROM FRONTEND
    if (region && region !== "Regions") query.customerRegion = region;
    if (gender && gender !== "Gender") query.gender = gender;
    if (category && category !== "Categories") query.productCategory = category;

    // MULTI-SELECT TAGS SUPPORT
    if (tags && tags !== "Tags") {
      const tagList = tags.split(",");
      query.tags = { $in: tagList };
    }

    // DATE RANGE
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    // SORTING
    const sortOrder = order === "asc" ? 1 : -1;
    const sortQuery = { [sortBy]: sortOrder };

    const skip = (page - 1) * limit;

    // EXECUTE QUERY
    const total = await Sale.countDocuments(query);
    const data = await Sale.find(query)
      .sort(sortQuery)
      .skip(Number(skip))
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      limit: Number(limit),
      data,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

export default router;
