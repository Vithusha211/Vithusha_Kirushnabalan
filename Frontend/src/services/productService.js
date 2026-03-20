import API from "./api";

export const getProducts = (params) => API.get("/products", { params });

export const addProduct = (product) => {
  if (product instanceof FormData) {
    return API.post("/products", product, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  }
  return API.post("/products", product);
};

export const updateProduct = (id, updates) => API.put(`/products/${id}`, updates);

export const deleteProduct = (id) => API.delete(`/products/${id}`);
