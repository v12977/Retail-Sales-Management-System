// frontend/src/services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:8080/api", 
  timeout: 15000,
});

// Get sales with old simple filters
export async function getSales(filters = {}) {
  const params = {
    page: filters.page ?? 1,
    limit: filters.limit ?? 10,
    search: filters.search ?? "",
    region: filters.region ?? "",
    category: filters.category ?? "",
    payment: filters.payment ?? "",
    tags: filters.tags ?? "",  
    sortBy: filters.sortBy ?? "date",
    order: filters.order ?? "desc",
    startDate: filters.startDate || "",
    endDate: filters.endDate || "",
  };

  const res = await API.get("/sales", { params });
  return res.data;
}
