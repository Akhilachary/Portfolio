import React from 'react'
import "./navbar.css"

const Navbar = () => {
  return (
    <div>
      <nav className='navbar'>
        <img src="logo.png" alt="logo" className='logo'  />
        <div className="desktopMenu">

        </div>
        <button className="desktopMenuBtn">
            <img src="" alt="" className='desktopMenuImg' />Contact Me
        </button>
      </nav>
    </div>
  )
}

export default Navbar
