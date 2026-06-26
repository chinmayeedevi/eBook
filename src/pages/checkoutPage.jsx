import "./checkoutPage.css";
import Navbar from "../common/Nav";
import "../common/nav.jsx";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function CheckoutPage() {
  const [coupon, setCoupon] = useState("");
  return (
        <div>
        <Navbar />
    <div className="checkout-page">
      <div className="checkout-container">
        {/* Left Side */}
        <div className="checkout-left">
          <h1>Checkout</h1>

          {/* Order Summary */}
          <div className="card">
            <h2>📚 Order Summary</h2>

            <div className="order-item">
              <img
                src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500"
                alt="Atomic Habits"
              />

              <div>
                <h3>Atomic Habits</h3>
                <p>James Clear</p>
                <span>₹399</span>
              </div>
            </div>
          </div>

          {/* Coupon */}
          <div className="card">
            <h2>🎁 Coupon Code</h2>

            <div className="coupon-box">
              <input
                type="text"
                placeholder="Enter coupon"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />

              <button>Apply</button>
            </div>
          </div>

          {/* Payment */}
          <div className="card">
            <h2>💳 Payment Method</h2>

            <label className="payment-option">
              <input type="radio" name="payment" defaultChecked />
              Credit / Debit Card
            </label>

            <label className="payment-option">
              <input type="radio" name="payment" />
              UPI
            </label>

            <label className="payment-option">
              <input type="radio" name="payment" />
              Net Banking
            </label>

            <label className="payment-option">
              <input type="radio" name="payment" />
              Wallet
            </label>
          </div>
        </div>

        {/* Right Side */}
        <div className="checkout-right">
          <div className="summary-card">
            <h2>Payment Summary</h2>

            <div className="row">
              <span>Book Price</span>
              <span>₹399</span>
            </div>

            <div className="row">
              <span>Discount</span>
              <span>- ₹100</span>
            </div>

            <div className="row">
              <span>Tax</span>
              <span>₹20</span>
            </div>

            <hr />

            <div className="row total">
              <span>Total</span>
              <span>₹319</span>
            </div>

            <button className="pay-btn"><Link to="myLibrary">Complete Purchase</Link>
              
            </button>

            <div className="confirmation">
              ✅ Secure Payment <br />
              Instant access after successful purchase.
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}