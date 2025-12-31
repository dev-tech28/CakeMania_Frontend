import React from 'react'
import './Dashboard.css'
import cakeLogo from '../../assets/cakemania_logo.svg'

function Dashboard() {
  return (
    <div>
      <div className='logo-header'>
        <div ><img src={cakeLogo} className='cake-logo' /></div>

        {/* <!-- Search Bar --> */}
            <div className="search-container">
                <input type="text" id="searchInput" className="search-input" placeholder="Search" />
                <button className="search-btn" onclick="handleSearch()">
                    <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.35-4.35"></path>
                    </svg>
                </button>
            </div>
      </div>
    </div>
  )
}

export default Dashboard
