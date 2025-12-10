import React, { useState, useEffect } from "react";
import {useParams , useNavigate} from 'react-router-dom';
import axios from "axios";
import "./OrderDetails.css";

const OrderDetails = () => {
  const [orders, setOrders] = useState([]);
  const [address , setAddress] = useState("");
  const [openFormFor , setOpenFormFor] = useState(null);
  const [showConfirm , setShowConfirm] = useState(false);
  const [orderToCancel , setOrderToCancel] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    const getAllOrders = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/v1/order/orders",
          {
            headers: {
              Authorization:
                `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        setOrders(res.data.orders);
      } catch (error) {
        console.log(error);
      }
    };
    getAllOrders();
  }, []);

  const handleCancelOrder = async(id) => {
    try{
      const res = await axios.delete(`http://localhost:5000/api/v1/order/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      alert("Order cancelled successfully");

      setOrders(prevOrders => prevOrders.filter(order => order._id !== id))
  } catch(error) {
    console.log(error);
    alert("Failed to cancel order");
  }
  };

  const handleAddressChange = async(id) => {
    try{
      const res = await axios.patch(`http://localhost:5000/api/v1/order/update/${id}`, {
        address
      } , {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      setOrders(prevOrders => prevOrders.map(o => o._id === id ? {...o , address: res.data.order.address} : o))

      setOpenFormFor(null);

      
      
    } catch(err) {
      console.log(err);
      alert("Failed to update order address");
    }
  }

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userId");
  navigate("/login");
};

  const confirmCancel = async() => {
    if(orderToCancel){
      await handleCancelOrder(orderToCancel);
    }
    
    setShowConfirm(false);
    setOrderToCancel(null);
  }

  const cancelPopUp = async() => {
    setShowConfirm(false);
    setOrderToCancel(null);
    navigate("/orders");
  }


return (
  <div className="order-page">
    <h2 className="orders-title">Your Orders</h2>

    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>

    {orders.length === 0 ? (
      <p className="no-orders">No orders to show here</p>
    ) : (
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order._id} className="order-card">

            <div className="order-header">
              <div>
                <h3 className="order-id">Order ID: {order._id}</h3>

                <p className="order-info">
                  <span className="label">Amount:</span> ₹{order.orderPrice}
                </p>

                <p className="order-info">
                  <span className="label">Payment:</span> {order.paymentMethod}
                </p>

                <p className="order-info">
                  <span className="label">Address:</span> {order.address}
                </p>
              </div>

              <div className="order-meta">
                <p className="order-status">{order.status}</p>
                <p className="order-date">
                  Ordered on: {new Date(order.createdAt).toLocaleString()}
                </p>
                <p>
                  Delivery within:{" "}
                  {new Date(
                    new Date(order.createdAt).getTime() +
                      8 * 24 * 60 * 60 * 1000
                  ).toLocaleString()}
                </p>
                <button
                  className="change-address"
                  onClick={() =>
                    setOpenFormFor(
                      openFormFor === order._id ? null : order._id
                    )
                  }
                >
                  {openFormFor === order._id ? "Close" : "Change Address"}
                </button>
              </div>
            </div>

            <div className="order-items">
              {order.orderItems.map((item) => (
                <div key={item._id} className="order-item">
                  <div className="item-image-box">
                    <img
                      src={item.productId.productImage}
                      alt={item.productId.name}
                      className="item-image"
                    />
                  </div>

                  <div className="item-details">
                    <h4 className="item-name">{item.productId.name}</h4>
                    <p className="item-desc">{item.productId.description}</p>
                    <span className="item-price">
                      ₹{item.productId.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            {openFormFor === order._id && (
              <div className="address-update-box">
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter new delivery address"
                  className="address-input"
                />
                <button
                  className="save-address-btn"
                  onClick={() => {
                    handleAddressChange(order._id)}}
                >
                  Save Address
                </button>
              </div>
            )}

            <button
              onClick={() => {
                
                setOrderToCancel(order._id)
                setShowConfirm(true)
              }}
              className="cancel-btn"
            >
              Cancel Order
            </button>

            <button
              className="track-order-btn"
              onClick={() => navigate(`/order/${order._id}`)}
            >
              Track your order
            </button>
          </div>
        ))}
      </div>
    )}
    {showConfirm && (
  <div className="popup-overlay">
    <div className="popup-box">
      <h3>Are you sure you want to cancel this order?</h3>
      
      <div className="popup-buttons">
        <button className="yes-btn" onClick={confirmCancel}>Yes</button>
        <button className="no-btn" onClick={cancelPopUp}>No</button>
      </div>
    </div>
  </div>
)}

  </div>
);

};

export default OrderDetails;
