import React from 'react'
import './Dashboard.css'
import cakeLogo from '../../assets/cakemania_logo.svg'

function Dashboard() {
  return (
    <div>
      {/* Top Header */}
      <div className="header">
        <div className="logo-section">
          <img src={cakeLogo} alt="CakeMania" className ="cake-logo"/>
        </div>

         {/* Search bar */}
        <div className="search-section">
          <input type="text" placeholder="Search" />
          <button className="search-button">🔍</button>
        </div>
        
        <div className="action-section">
          <div className="action-item">❤️ Wishlist</div>
          <div className="action-item">👤 My Account</div>
          <div className="cart-item">0 item(s) - Rs 0.00 🛒</div>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="menu-bar">
        <a href="#">Our Collection</a>
        <a href="#">About Us</a>
        <a href="#">X-Mas And New Year Cakes</a>
        <a href="#">Offers</a>
        <a href="#">Track Your Order</a>
        <a href="#">Contact Us</a>
        <a href="#">Menu Item</a>
      </div>
    </div>
  )
}

export default Dashboard
