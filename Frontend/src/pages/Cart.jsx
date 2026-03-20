import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import '../styles/Cart.css';

const Cart = () => {
  const { cart, removeFromCart, total } = useContext(CartContext);

  const handleRemove = (id) => {
    removeFromCart(id);
    toast.info("Item removed from cart");
  };

  return (
    <div className="page-container cart-container">
      <h2>Cart</h2>
      {cart.map((item) => (
        <div key={item._id} className="cart-item">
          <p>{item.name} x {item.quantity}</p>
          <button onClick={() => handleRemove(item._id)}>Remove</button>
        </div>
      ))}
      <h3>Total: Rs. {total}</h3>
      <Link to="/checkout">Checkout</Link>
    </div>
  );
};

export default Cart;