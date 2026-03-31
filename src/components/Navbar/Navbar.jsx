import "./Navbar.css"
import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <div className='navbar'>

      <ul className='nav-menu'>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Me</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/certificates">Certificates</Link></li>
        <li><Link to="/contact">Contact Me</Link></li>
      </ul>

      {/* CONNECT BUTTON → LINKEDIN */}
      <a 
        href="https://www.linkedin.com/in/akhilamaheshwaram/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="nav-connect"
      >
        Connect with me
      </a>

    </div>
  )
}

export default Navbar