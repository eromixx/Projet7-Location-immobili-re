import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/logo.svg';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/">
            <img src={logo} alt="Kasa" className="header-logo" />
          </Link>
          <nav className="header-nav">
            <NavLink 
              to="/" 
              className="nav-link"
            >
              Accueil
            </NavLink>
            <NavLink 
              to="/about" 
              className="nav-link"
            >
              A Propos
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;