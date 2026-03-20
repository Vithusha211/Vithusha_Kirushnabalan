import API from "./api";

export const createOrder = (data) => API.post("/orders", data);

export const getOrders = (token) =>
  API.get("/orders", { headers: { Authorization: `Bearer ${token}` } });