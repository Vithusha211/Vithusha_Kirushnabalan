import { useEffect, useState, useContext } from "react";
import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import { CartContext } from "../context/CartContext";
import '../styles/Home.css';

const Home = () => {
  const { cart, addToCart } = useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "admin";

  const categories = Array.from(
    new Set(products.map((p) => p.category).filter(Boolean))
  );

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

  // Fetch products from backend
  useEffect(() => {
    loadProducts();
  }, []);

  // Filter products based on search and category
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const lowStockThreshold = 5;
  const lowStockProducts = products.filter((p) => p.stock <= lowStockThreshold);
  const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);

  const handleProductUpdated = (updatedProduct) => {
    setProducts((prev) => prev.map((p) => (p._id === updatedProduct._id ? updatedProduct : p)));
  };

  const handleProductDeleted = (deletedId) => {
    setProducts((prev) => prev.filter((p) => p._id !== deletedId));
  };

  return (
    <div className="page-container">
      <h2>SPAR Franchise (France) Grocery Products</h2>

      {isAdmin && (
        <div style={{ marginBottom: 16, color: "#184a79" }}>
          <strong>Total stock units:</strong> {totalStock} &nbsp;|&nbsp;
          <strong>Low stock items (&le; {lowStockThreshold}):</strong> {lowStockProducts.length}
        </div>
      )}

      <div className="search-filter">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <CategoryFilter
          categories={categories.length > 0 ? categories : ["Fruits", "Vegetables", "Dairy", "Beverages", "Snacks"]}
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
              isAdmin={isAdmin}
              onProductUpdated={handleProductUpdated}
              onProductDeleted={handleProductDeleted}
            />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;