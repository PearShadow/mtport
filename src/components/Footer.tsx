import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Link2, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-info">
          <Link to="/" className="logo footer-logo">
            MTPORT<span>.BA</span>
          </Link>
          <p className="footer-desc">
            Professional industrial machine repair, maintenance, and automation solutions. 
            Trusted by production facilities across Bosnia and Herzegovina.
          </p>
          <div className="social-links">
            <a href="#"><Globe size={20} /></a>
            <a href="#"><Link2 size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/services"><ArrowRight size={14} /> Services</Link></li>
            <li><Link to="/about"><ArrowRight size={14} /> About Us</Link></li>
            <li><Link to="/projects"><ArrowRight size={14} /> Projects</Link></li>
            <li><Link to="/blog"><ArrowRight size={14} /> Industrial Blog</Link></li>
            <li><Link to="/contact"><ArrowRight size={14} /> Contact</Link></li>
          </ul>
        </div>

        <div className="footer-services">
          <h3>Services</h3>
          <ul>
            <li>Machine Repair</li>
            <li>Preventive Maintenance</li>
            <li>PLC Programming</li>
            <li>Electrical Diagnostics</li>
            <li>Industrial Automation</li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <div className="contact-item">
            <MapPin size={20} className="contact-icon" />
            <span>Industrial Zone, Sarajevo, Bosnia</span>
          </div>
          <div className="contact-item">
            <Phone size={20} className="contact-icon" />
            <span>+387 33 000 000</span>
          </div>
          <div className="contact-item">
            <Mail size={20} className="contact-icon" />
            <span>info@mtport.ba</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} MTPORT.BA. All rights reserved.</p>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: var(--color-navy);
          color: white;
          padding: 5rem 0 0;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }
        .footer-logo {
          color: white;
          margin-bottom: 1.5rem;
          display: inline-block;
        }
        .footer-desc {
          color: #a0aec0;
          margin-bottom: 1.5rem;
          max-width: 300px;
        }
        .social-links {
          display: flex;
          gap: 1rem;
        }
        .social-links a {
          color: white;
          background: rgba(255,255,255,0.1);
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
        }
        .social-links a:hover {
          background: var(--color-accent);
        }
        .footer h3 {
          color: white;
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          position: relative;
          padding-bottom: 0.5rem;
        }
        .footer h3::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 30px;
          height: 2px;
          background-color: var(--color-accent);
        }
        .footer ul li {
          margin-bottom: 0.8rem;
          color: #a0aec0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .footer ul li a {
          color: #a0aec0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .footer ul li a:hover {
          color: white;
          padding-left: 5px;
        }
        .contact-item {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
          color: #a0aec0;
        }
        .contact-icon {
          color: var(--color-accent);
          flex-shrink: 0;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding: 2rem 0;
          text-align: center;
          color: #718096;
          font-size: 0.9rem;
        }

        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
