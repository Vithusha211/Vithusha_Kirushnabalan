import { Link } from "react-router-dom";
import '../styles/Navbar.css';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav>
      <Link to="/home">Home</Link> | 
      <Link to="/cart">Cart</Link> | 
      <Link to="/checkout">Checkout</Link> | 
      <Link to="/orders">Orders</Link>
      {user?.role === "admin" && (
        <>
          | <Link to="/admin-add-product">Add Product</Link>
          | <Link to="/admin-manage">Manage Products</Link>
        </>
      )}
      {user ? (
        <> | <button onClick={onLogout} className="logout-btn">Logout</button></>
      ) : (
        <> | <Link to="/login">Login</Link> | <Link to="/register">Register</Link></>
      )}
    </nav>
  );
};

export default Navbar;
