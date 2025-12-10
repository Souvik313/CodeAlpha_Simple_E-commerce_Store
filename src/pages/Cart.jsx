import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const showAllCartProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/v1/cart/", {
        headers:{
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      const cart = res.data.items || res.data.data || [];
      setCartItems(cart);
    } catch (error) {
      console.log(error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const response = await axios.patch(`http://localhost:5000/api/v1/cart/remove`, 
        {productId: productId},
        {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }});

      
      setCartItems(response.data.items);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    showAllCartProducts();
  }, []);

  const totalPrice = (cartItems || []).reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container" style={{ padding: "20px" }}>
      <h2 style={{
        width: "100%",
        textAlign: "center",
        marginBottom: "10px",
      }}>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No products in cart</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="cart-item"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  marginBottom: "20px",
                  borderBottom: "1px solid #ddd",
                  paddingBottom: "10px",
                }}
              >
                <img
                  src={item.productImage}
                  alt={item.name}
                  width="100"
                  style={{ borderRadius: "8px" }}
                />

                <div style={{ flexGrow: 1 }}>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <p>
                    Price: <b>₹{item.price}</b>
                  </p>
                  <p>Quantity: {item.quantity}</p>
                  <p>Rating: {item.rating}</p>
                </div>

                <button
                  onClick={() => removeFromCart(item.productId)}
                  style={{
                    padding: "8px 12px",
                    background: "red",
                    color: "white",
                    borderRadius: "5px",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
                <button
                onClick={() => navigate("/order", {state: {cartItem: item}})}
                style= {{
                   padding: "8px 12px",
                    background: "yellow",
                    color: "black",
                    borderRadius: "5px",
                    border: "none",
                    cursor: "pointer", 
                }}>Place order</button>
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: "20px" }}>
            Total Price: <b>₹{totalPrice}</b>
          </h3>
        </>
      )}
    </div>
  );
};

export default Cart;
