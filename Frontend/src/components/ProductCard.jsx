import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import { updateProduct, deleteProduct } from "../services/productService";
import '../styles/ProductCard.css';

const ProductCard = ({ product, isAdmin = false, onProductUpdated, onProductDeleted }) => {
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(product.name);
  const [editPrice, setEditPrice] = useState(product.price);
  const [editStock, setEditStock] = useState(product.stock || 0);

  const handleAdd = () => {
    const qty = Math.max(1, Number(quantity));
    if (product.stock && qty > product.stock) {
      return toast.error("Not enough stock available");
    }
    addToCart(product, qty);
    toast.success(`${product.name} (${qty}) added to cart!`);
    setQuantity(1);
  };

  const handleSave = async () => {
    if (!editName || !editPrice || editStock < 0) {
      return toast.error("Please enter valid product values.");
    }

    const updates = {
      name: editName,
      price: Number(editPrice),
      stock: Number(editStock),
    };

    try {
      const res = await updateProduct(product._id, updates);
      toast.success("Product updated successfully.");
      setIsEditing(false);
      onProductUpdated?.(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update product.");
    }
  };

  const handleRemove = async () => {
    if (!window.confirm(`Delete product '${product.name}'?`)) return;

    try {
      await deleteProduct(product._id);
      toast.success("Product deleted successfully.");
      onProductDeleted?.(product._id);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product.");
    }
  };

  return (
    <div className="product-card">
      {product.image && <img src={product.image} alt={product.name} />}
      {isEditing ? (
        <>
          <input value={editName} onChange={(e) => setEditName(e.target.value)} />
          <input type="number" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} />
          <input type="number" min="0" value={editStock} onChange={(e) => setEditStock(e.target.value)} />
        </>
      ) : (
        <>
          <h3>{product.name}</h3>
          <p>Rs. {product.price}</p>
          <p className="stock-badge">Stock: {product.stock ?? 0}</p>
        </>
      )}

      {isAdmin ? (
        <div className="admin-action-row">
          {isEditing ? (
            <>
              <button className="small-btn save-btn" onClick={handleSave}>Save</button>
              <button className="small-btn cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
            </>
          ) : (
            <>
              <button className="small-btn edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
              <button className="small-btn delete-btn" onClick={handleRemove}>Delete</button>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="quantity-row">
            <label htmlFor={`qty-${product._id}`}>Qty:</label>
            <input
              id={`qty-${product._id}`}
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
          <button className="add-cart-btn" onClick={handleAdd}>Add to Cart</button>
        </>
      )}

      {isAdmin && !isEditing && (
        <small style={{ color: product.stock <= 5 ? '#d63333' : '#196754' }}>
          {product.stock <= 5 ? 'Low stock' : 'Stock okay'}
        </small>
      )}
    </div>
  );
};

export default ProductCard;