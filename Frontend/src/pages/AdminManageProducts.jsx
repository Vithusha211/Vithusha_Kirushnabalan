import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import '../styles/Home.css';

const AdminManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const categories = Array.from(
    new Set(products.map((p) => p.category).filter(Boolean))
  );

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const lowStockThreshold = 5;
  const lowStockProducts = products.filter((p) => p.stock <= lowStockThreshold);
  const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);

  const handleUpdated = (updatedProduct) => {
    setProducts((prev) => prev.map((p) => (p._id === updatedProduct._id ? updatedProduct : p)));
  };

  const handleDeleted = (deletedId) => {
    setProducts((prev) => prev.filter((p) => p._id !== deletedId));
  };

  return (
    <div className="page-container">
      <h2>Admin Product Stock Management</h2>
      <p>
        Total stock: <strong>{totalStock}</strong> | Low stock products: <strong>{lowStockProducts.length}</strong>
      </p>

      <div className="search-filter">
        <input
          type="text"
          placeholder="Search product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #b4d0ec", width: "50%" }}
        />
        <CategoryFilter
          categories={categories.length > 0 ? categories : ["Fruits","Vegetables","Dairy","Beverages","Snacks"]}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>

      <div className="product-grid">
        {loading ? (
          <p>Loading products...</p>
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              isAdmin={true}
              onProductUpdated={handleUpdated}
              onProductDeleted={handleDeleted}
            />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default AdminManageProducts;
