import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo">
          MTPORT<span>.BA</span>
        </Link>

        <nav className={`nav ${isOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a href="tel:+38700000000" className="header-phone">
            <Phone size={18} />
            <span>+387 00 000 000</span>
          </a>
          <button className="menu-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      <style>{`
        .header {
          height: var(--header-height);
          background: var(--color-white);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
        }
        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--color-navy);
          letter-spacing: -1px;
        }
        .logo span {
          color: var(--color-accent);
        }
        .nav-list {
          display: flex;
          gap: 2rem;
        }
        .nav-link {
          font-weight: 600;
          color: var(--color-navy);
          text-transform: uppercase;
          font-size: 0.9rem;
          letter-spacing: 0.5px;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--color-accent);
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .header-phone {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-navy);
          font-weight: 700;
        }
        .menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--color-navy);
        }

        @media (max-width: 992px) {
          .nav {
            position: absolute;
            top: var(--header-height);
            left: 0;
            width: 100%;
            background: var(--color-white);
            height: 0;
            overflow: hidden;
            transition: var(--transition);
          }
          .nav-open {
            height: calc(100vh - var(--header-height));
          }
          .nav-list {
            flex-direction: column;
            align-items: center;
            padding: 2rem 0;
          }
          .menu-btn {
            display: block;
          }
          .header-phone span {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
