import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { createOrder } from "../services/orderService";
import { toast } from "react-toastify";
import '../styles/Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, total, clearCart } = useContext(CartContext);
  const [form, setForm] = useState({ customerName: "", phone: "", address: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!form.customerName || !form.phone || !form.address) {
      return toast.error("All fields are required");
    }

    if (cart.length === 0) {
      return toast.error("Your cart is empty");
    }

    setSubmitting(true);

    try {
      const order = { ...form, items: cart, totalAmount: total };
      await createOrder(order);
      toast.success("Order placed successfully!");
      clearCart();
      setForm({ customerName: "", phone: "", address: "" });
      navigate("/home");
    } catch (error) {
      console.error(error);
      toast.error("Failed to place order. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container checkout-container">
      <h2>Checkout</h2>
      <input
        placeholder="Name"
        value={form.customerName}
        onChange={(e) => setForm({ ...form, customerName: e.target.value })}
      />
      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <textarea
        placeholder="Address"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />
      <button onClick={handleSubmit} disabled={submitting || cart.length === 0}>
        {submitting ? "Placing order..." : "Place Order"}
      </button>
    </div>
  );
};

export default Checkout;