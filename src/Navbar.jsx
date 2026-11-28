import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar({ isLoggedIn, setIsLoggedIn }) {
  return (
    <nav className="navbar">
      <h1 className="logo"> tara Milktea!</h1>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>
          Menu
        </NavLink>
        <NavLink to="/order" className={({ isActive }) => isActive ? "active-link" : ""}>
          My Drinks
        </NavLink>
        
        <button 
          className="login-btn" 
          onClick={() => setIsLoggedIn(!isLoggedIn)}
        >
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;