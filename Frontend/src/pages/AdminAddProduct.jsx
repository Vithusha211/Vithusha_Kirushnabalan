// Reusable admin add product form
import { useState } from "react";
// service to send product request
import { addProduct } from "../services/productService"; // call backend API
// toast messages
import { toast } from "react-toastify";
// styles for admin page
import '../styles/AdminAddProduct.css';

const AdminAddProduct = () => {
  // input state values
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [imageFile, setImageFile] = useState(null);

  // categories dropdown values
  const categories = ["Fruits", "Vegetables", "Dairy", "Beverages", "Snacks", "Bakery", "Meat"];

  const handleAdd = async () => {
    if (!name || !category || !price || !stock) {
      return toast.error("Please fill all required fields");
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("category", category);
      formData.append("price", price);
      formData.append("stock", stock);

      if (imageFile) {
        formData.append("image", imageFile);
      }

      await addProduct(formData);

      toast.success("Product added successfully!");
      setName(""); setCategory(""); setPrice(""); setStock(""); setImageFile(null);
    } catch (err) {
      toast.error("Failed to add product");
    }
  };

  return (
    <div className="page-container admin-form-container">
      <h2>Add Product</h2>
      <input value={name} placeholder="Name" onChange={e => setName(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <input value={price} type="number" placeholder="Price" onChange={e => setPrice(e.target.value)} />
      <input value={stock} type="number" placeholder="Stock" onChange={e => setStock(e.target.value)} />
      <input
        type="file"
        accept="image/png, image/jpeg"
        onChange={(e) => setImageFile(e.target.files[0])}
      />
      <button onClick={handleAdd}>Add Product</button>
    </div>
  );
};

export default AdminAddProduct;