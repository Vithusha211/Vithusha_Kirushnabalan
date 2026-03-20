// Orders page to show all orders for admin
import { useEffect, useState } from "react";
import { getOrders } from "../services/orderService";
import '../styles/Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      const res = await getOrders(user.token);
      setOrders(res.data);
    };
    fetchOrders();
  }, []);

  return (
    <div className="page-container orders-container">
      <h2>Orders</h2>
      {orders.map((o) => (
        <div key={o._id} className="orders-item">
          <div>
            <p><strong>{o.customerName}</strong> - Rs.{o.totalAmount}</p>
            <p>{new Date(o.createdAt).toLocaleString()}</p>
          </div>
          <button onClick={() => setSelectedOrder(o)}>View Details</button>
        </div>
      ))}
      {selectedOrder && (
        <div className="order-detail-box">
          <h3>Order Detail</h3>
          <p><b>Customer:</b> {selectedOrder.customerName}</p>
          <p><b>Phone:</b> {selectedOrder.phone}</p>
          <p><b>Address:</b> {selectedOrder.address}</p>
          <p><b>Total:</b> Rs.{selectedOrder.totalAmount}</p>
          <h4>Items:</h4>
          <ul>
            {selectedOrder.items.map((item) => (
              <li key={item._id}>{item.name} x {item.quantity} (Rs. {item.price})</li>
            ))}
          </ul>
          <button onClick={() => setSelectedOrder(null)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default Orders;