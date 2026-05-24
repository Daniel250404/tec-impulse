import React from 'react';
import './Navbar.css';

const Navbar: React.FC = () => (
  <nav className="navbar">
    <div className="nav-left"><strong>Tec-Impulse</strong></div>
    <div className="nav-right">
      <button>Inicio</button>
      <button>Explorar</button>
      <button>Mi negocio</button>
    </div>
  </nav>
);
export default Navbar;