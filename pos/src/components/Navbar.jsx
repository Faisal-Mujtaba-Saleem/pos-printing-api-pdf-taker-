import React from "react"
import "./navbar.css"

function Navbar() {
  return (
    <div className="app-container">
<header className="top-bar">
  <div className="left-section">
    <img
      src="https://pos.foodtimesoman.com/public/images/logo.png"
      alt="minimax Logo"
      className="logo"
    />
    <span className="order-text">1 OF 1</span>
  </div>

  <div className="right-section">
    <img
      src="https://www.gravatar.com/avatar/75d23af433e0cea4c0e45a56dba18b30"
      alt="User Image"
      className="user-image"
    />
    <span className="user-name">Alsaad</span>
  </div>
</header>

      <main className="main-content">
        <h2>Take Away</h2>
        <div className="content-row">
          <div className="left-controls">
            <input
              type="text"
              placeholder="Scan Barcode"
              className="input-box"
            />
            <select className="dropdown">
              <option>Walking Customer</option>
              <option>Dine-In</option>
              <option>Delivery</option>
            </select>
          </div>

          <div className="right-buttons">
            <button className="home-btn">🏠 Home</button>
            <button className="running-orders-btn">📄 Running Orders</button>
            <button className="exit-btn">🚪 Exit</button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Navbar
