import Sale from "../models/Sale.js";

export const getSales = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 10,
      search = "",
      categories,
      regions,
      payments,
      tags,
      startDate,
      endDate,
      sort,
      category,
      region,
      payment,
    } = req.query;

    const query = {};

    // 🔍 Full-text search
    if (search) {
      const regex = new RegExp(search, "i");
      query.$or = [
        { customerName: regex },
        { phoneNumber: regex }
      ];
    }

    // 🔥 MULTI-SELECT: categories
    if (categories) {
      const arr = categories.split(",").filter(Boolean);
      if (arr.length > 0) query.productCategory = { $in: arr };
    } else if (category) {
      query.productCategory = category;
    }

    // 🔥 MULTI-SELECT: regions
    if (regions) {
      const arr = regions.split(",").filter(Boolean);
      if (arr.length > 0) query.customerRegion = { $in: arr };
    } else if (region) {
      query.customerRegion = region;
    }

    // 🔥 MULTI-SELECT: payments
    if (payments) {
      const arr = payments.split(",").filter(Boolean);
      if (arr.length > 0) query.paymentMethod = { $in: arr };
    } else if (payment) {
      query.paymentMethod = payment;
    }

    // 🔥 MULTI-SELECT: tags
    if (tags) {
      const arr = tags.split(",").filter(Boolean);
      if (arr.length > 0) query.tags = { $in: arr };
    }

    // 📅 Date range
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    // 🔽 Sorting
    let sortObj = {};
    if (sort === "date_desc") sortObj = { date: -1 };
    else if (sort === "qty_desc") sortObj = { quantity: -1 };
    else if (sort === "name_asc") sortObj = { customerName: 1 };
    else sortObj = { date: -1 }; // default newest

    const skip = (page - 1) * limit;

    const [total, data] = await Promise.all([
      Sale.countDocuments(query),
      Sale.find(query)
        .sort(sortObj)
        .skip(Number(skip))
        .limit(Number(limit))
    ]);

    return res.json({
      success: true,
      total,
      page: Number(page),
      limit: Number(limit),
      data,
    });

  } catch (err) {
    console.error("Error in getSales:", err);
    res.status(500).json({ message: err.message });
  }
};
