import React, {useState , useEffect} from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './Checkout.css';
const CheckOut = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const {cartItem} = location.state || {};

    const [address , setAddress] = useState("");
    const [paymentMethod , setPaymentMethod] = useState("COD");
    const [error , setError] = useState(null);
    const [openForm , setOpenForm] = useState(false);

    useEffect(() => {
        if(!cartItem){
            setError("No product selected for checkout");
        }
    }, [cartItem])

    const placeOrder = async() => {
        if(!address){
            setError("Address must be provided");
            return;
        }

        try{
            const res = await axios.post("http://localhost:5000/api/v1/order/place" , {
                cartItemId: cartItem._id,
                address,
                paymentMethod
            },
            {
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })

            if(res.data.success){
                alert("Order placed successfully");
                navigate("/cart");
            }
        } catch(error) {
            console.log(error);
            setError("Something went wrong...Please try again!")
        }
    }

    if (!cartItem) {
        return <h3 style={{ padding: "20px" }}>No item selected for checkout</h3>;
    }

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Checkout</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div
        style={{
          display: "flex",
          gap: "20px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <img
          src={cartItem.productImage}
          alt={cartItem.name}
          width="120"
          style={{ borderRadius: "8px" }}
        />

        <div>
          <h3>{cartItem.name}</h3>
          <p>{cartItem.description}</p>
          <p>
            Price: <b>₹{cartItem.price}</b>
          </p>
          <p>Quantity: {cartItem.quantity || 1}</p>

          <h3>Total: ₹{cartItem.price * cartItem.quantity || cartItem.price}</h3>
        </div>
      </div>

      
      <div style={{ marginBottom: "20px" }}>
        <label>
          <b>Delivery Address:</b>
        </label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{
            width: "100%",
            height: "100px",
            padding: "10px",
            marginTop: "5px",
            borderRadius: "8px",
            border: "1px solid #aaa",
          }}
        />
      </div>

      
      <div style={{ marginBottom: "20px" }}>
        <label>
          <b>Payment Method:</b>
        </label>

        <select
          value={paymentMethod}
          onChange={(e) => {
            setPaymentMethod(e.target.value)
            setOpenForm(true)
          }}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #aaa",
            marginTop: "5px",
          }}
        >
          <option value="COD">COD</option>
          <option value="UPI">UPI</option>
          <option value="Debit Card">Debit Card</option>
          <option value="Credit Card">Credit Card</option>
        </select>
          {openForm && paymentMethod === "UPI" && (
            <form className='UPI-form'>
              <label htmlFor="upi-id" className='upi-label'>Enter UPI ID:</label>
              <input type="text" className='upi-input' placeholder='Correct UPI ID here..'/>
            </form>
          )}
          {openForm && paymentMethod === "Debit Card" && (
            <form className='Debit-card-form'>
              <label htmlFor="debit-card-number" className='debit-label'>Enter your debit card number:</label>
              <input type="number" className='card-input' placeholder='Enter your 16 digit card number here..' required/>

              <label htmlFor="expiry date" className='debit-label'>Enter expiry date:</label>
              <input type="date" id='expiry-date' min={new Date().toLocaleString()} required/>

              <label htmlFor="cvv" className='debit-label'>Enter CVV No. :(See back side of card)</label>
              <input type="number" className='card-input' placeholder='Enter 3-digit cvv number..' required/>
            </form>
          )}
          {openForm && paymentMethod === "Credit Card" && (
            <form className='Credit-card-form'>
              <label htmlFor="credit-card-number" className='credit-label'>Enter your credit card number:</label>
              <input type="number" className='card-input' placeholder='Enter your 16 digit card number here..' required/>

              <label htmlFor="expiry date" className='credit-label'>Enter expiry date:</label>
              <input type="date" id='expiry-date' min={new Date().toLocaleString()} required/>

              <label htmlFor="cvv" className='credit-label'>Enter CVV No. :(See back side of card)</label>
              <input type="number" className='card-input' placeholder='Enter 3-digit cvv number..' required/>
            </form>
          )}
      </div>

      <button
        onClick={placeOrder}
        style={{
          padding: "12px 18px",
          width: "100%",
          background: "#28a745",
          borderRadius: "8px",
          color: "white",
          fontSize: "16px",
          cursor: "pointer",
          border: "none",
        }}
      >
        Confirm Order
      </button>
    </div>
  );
}

export default CheckOut;