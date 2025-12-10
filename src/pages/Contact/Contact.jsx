import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [sendStatus , setSendStatus] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = (e) => {
  e.preventDefault();
    setSendStatus(true);
  setSuccessMsg("");
  setTimeout(() => {
    setSuccessMsg("Your message has been sent successfully! ✔");
            setSendStatus(false);
    setTimeout(() => {

      setSuccessMsg("");
        setFormData({
    name: "",
    email: "",
    message: ""
  });
    }, 3000);
  }, 3000);
};

  return (
    <div className="contact-container">
      <h2>Contact Us</h2>

      {successMsg && <div className="success-popup">{successMsg}</div>}

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Full Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email Address:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message:</label>
        <textarea
          name="message"
          placeholder="Write your message here..."
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit" className="contact-btn">
          {sendStatus ? "Sending Message.." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default Contact;
