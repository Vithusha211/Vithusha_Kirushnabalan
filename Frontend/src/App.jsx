// import router helpers from react-router-dom
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
// import useState hook from React
import { useState } from "react";

// import page components
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import AdminAddProduct from "./pages/AdminAddProduct";
import AdminManageProducts from "./pages/AdminManageProducts";
import Navbar from "./components/Navbar";
// import cart context provider
import { CartProvider } from "./context/CartContext";

// AppRoutes handles which pages show
const AppRoutes = ({ user, setUser, onLogout }) => {
  // get current URL path
  const location = useLocation();
  // hide navbar at login/register root pages
  const hideNavbar = ["/", "/login", "/register"].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar user={user} onLogout={onLogout} />}
      <CartProvider>
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={user ? <Navigate to="/home" /> : <Login setUser={setUser} />}
            />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register setUser={setUser} />} />

            {/* Protected routes require login */}
            <Route path="/home" element={user ? <Home /> : <Navigate to="/login" />} />
            <Route path="/cart" element={user ? <Cart /> : <Navigate to="/login" />} />
            <Route path="/checkout" element={user ? <Checkout /> : <Navigate to="/login" />} />
            <Route path="/orders" element={user && user.role === "admin" ? <Orders /> : <Navigate to="/login" />} />
            <Route path="/admin-add-product" element={user && user.role === "admin" ? <AdminAddProduct /> : <Navigate to="/login" />} />
            <Route path="/admin-manage" element={user && user.role === "admin" ? <AdminManageProducts /> : <Navigate to="/login" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </CartProvider>
    </>
  );
};


// root app component
function App() {
  // read saved user from local storage once
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  // logout handler clears storage and user state
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <BrowserRouter>
      <AppRoutes user={user} setUser={setUser} onLogout={handleLogout} />
    </BrowserRouter>
  );
}

// export default app function
export default App;
