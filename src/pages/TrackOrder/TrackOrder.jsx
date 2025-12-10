import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './TrackOrder.css';

const TrackOrder = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/v1/order/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          }
        );
        setOrder(res.data.orderDetails);
        setLoading(false);

      } catch (err) {
        console.log(err);
        setError("Failed to fetch order.");
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) return <p>Loading order details...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  const orderDate = new Date(order.createdAt);
  const deliveryDate = new Date(orderDate);
  deliveryDate.setDate(deliveryDate.getDate() + 7); // Auto add 7 days

  const today = new Date();
  const totalDays = (deliveryDate - orderDate) / (1000 * 60 * 60 * 24);
  const passedDays = (today - orderDate) / (1000 * 60 * 60 * 24);
  const progressPercent = Math.min((passedDays / totalDays) * 100, 100);

  const trackingSteps = [
    "Order Confirmed",
    "Packed",
    "Shipped",
    "Out For Delivery",
    "Delivered"
  ];

  const currentStep = Math.floor((progressPercent / 100) * trackingSteps.length);

  return (
    <div className="track-container">
      <h2 className="track-title">Track Your Order</h2>

      <div className="track-card">
        <div className="track-section">
          <p><span className="label">Order ID:</span> {order._id}</p>
          <p><span className="label">Status:</span> {order.status}</p>
          <p><span className="label">Total Amount:</span> ₹{order.orderPrice}</p>
          <p><span className="label">Payment Status:</span> Paid</p>
          <p><span className="label">Payment Method:</span> {order.paymentMethod}</p>
          <p><span className="label">Address:</span> {order.address}</p>
          <p><span className="label">Order Date:</span> {orderDate.toDateString()}</p>
          <p><span className="label">Estimated Delivery:</span> {deliveryDate.toDateString()}</p>
        </div>

        <h3 className="track-progress-title">Delivery Progress</h3>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <div className="steps-container">
          {trackingSteps.map((step, index) => (
            <div
              key={index}
              className={`step ${index <= currentStep ? "step-active" : ""}`}
            >
              <span className="dot"></span>
              <p>{step}</p>
            </div>
          ))}
        </div>

        <h3 className="items-title">Items in this order</h3>

        <ul className="track-items">
          {order.orderItems?.map((item) => (
            <li key={item._id} className="track-item">
              <span className="item-name">Product ID: {item.productId}</span>
              <span className="item-qty">× {item.quantity}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TrackOrder;
