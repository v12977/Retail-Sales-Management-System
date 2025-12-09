// frontend/src/App.jsx
import { useEffect, useState } from "react";
import { getSales } from "./services/api.js";

export default function App() {
  const [sales, setSales] = useState([]);
  const [total, setTotal] = useState(0);

  const [page, setPage] = useState(1);
  const limit = 10;
  const totalPages = Math.ceil(total / limit);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [region, setRegion] = useState("");
  const [payment, setPayment] = useState("");

  // Fetch data on load + changes
  useEffect(() => {
    loadSales(page);
  }, [page, search, category, region, payment]);

  async function loadSales(p = 1) {
    const req = {
      page: p,
      limit,
      search,
      category,
      region,
      payment,
    };

    const res = await getSales(req);

    if (res && res.success) {
      setSales(res.data || []);
      setTotal(res.total || 0);
      setPage(Number(res.page) || p);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <h1 className="text-center text-4xl font-bold py-8">
        Retail Sales Dashboard
      </h1>

      {/* Main card */}
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-8">

        {/* Total Records */}
        <h2 className="text-center text-lg font-medium mb-4">
          Total Records: {total} | Page: {page}/{totalPages}
        </h2>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search by customer name or phone..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full px-4 py-3 border rounded-lg"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex gap-4 mb-6">

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Beauty">Beauty</option>
          </select>

          <select
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="">All Regions</option>
            <option value="North">North</option>
            <option value="South">South</option>
            <option value="East">East</option>
            <option value="West">West</option>
          </select>

          <select
            value={payment}
            onChange={(e) => {
              setPayment(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="">All Payments</option>
            <option value="Cash">Cash</option>
            <option value="Debit Card">Debit Card</option>
            <option value="Credit Card">Credit Card</option>
            <option value="UPI">UPI</option>
            <option value="Wallet">Wallet</option>
          </select>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-2">
            <thead>
              <tr className="bg-gray-200 text-gray-700 text-sm">
                <th className="px-4 py-2">Customer Name</th>
                <th className="px-4 py-2">Phone</th>
                <th className="px-4 py-2">Product</th>
                <th className="px-4 py-2 text-center">Qty</th>
                <th className="px-4 py-2 text-right">Total (₹)</th>
              </tr>
            </thead>

            <tbody>
              {sales.length ? (
                sales.map((s, i) => (
                  <tr key={i} className="bg-white shadow rounded-lg">
                    <td className="px-4 py-3">{s.customerName}</td>
                    <td className="px-4 py-3">{s.phoneNumber}</td>
                    <td className="px-4 py-3">{s.productName}</td>
                    <td className="px-4 py-3 text-center">{s.quantity}</td>
                    <td className="px-4 py-3 text-right text-blue-700 font-semibold">
                      ₹{Number(s.finalAmount).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-gray-500">
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between mt-6">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-6 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-gray-700">
            Page <b>{page}</b> of <b>{totalPages}</b>
          </span>

          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
