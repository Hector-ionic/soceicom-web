import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';

export default function Navbar({ darkMode, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="nav-logo">
          <h1>
            <Link to="/" onClick={closeMenu} className="gradient-text">
              SOCEICOM
            </Link>
          </h1>
        </div>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><NavLink to="/" onClick={closeMenu} className="nav-link">Inicio</NavLink></li>
          <li><NavLink to="/cursos" onClick={closeMenu} className="nav-link">Cursos</NavLink></li>
          <li><NavLink to="/noticias" onClick={closeMenu} className="nav-link">Noticias</NavLink></li>
          <li><NavLink to="/revista" onClick={closeMenu} className="nav-link">Revista Bitácora</NavLink></li>
          <li><NavLink to="/podcasts" onClick={closeMenu} className="nav-link">Podcasts</NavLink></li>
          <li><NavLink to="/conocenos" onClick={closeMenu} className="nav-link">Conócenos</NavLink></li>
          <li><NavLink to="/material" onClick={closeMenu} className="nav-link">Material Digital</NavLink></li>
        </ul>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
