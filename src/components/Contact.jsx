import React, { useState } from "react";
import "../App.css"; // or "./Contact.css"

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Show success message
    setSuccess("Message Sent Successfully!");

    // Clear fields
    setFormData({
      name: "",
      email: "",
      message: ""
    });

    // Hide message after 3 seconds
    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        <div className="contact-header">
          <div className="line"></div>
          <h2>Contact</h2>
        </div>

        <div className="contact-card">
          <form onSubmit={handleSubmit}>
            
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="contact-input"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="contact-input"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="contact-input"
              required
            ></textarea>

            <button type="submit" className="contact-btn">
              Send Message
            </button>

            {success && <p className="success-msg">{success}</p>}
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;