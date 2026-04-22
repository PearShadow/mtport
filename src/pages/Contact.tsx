import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Expert technical support is just a message away.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p className="contact-intro">
              Whether you need an urgent repair, a routine maintenance quote, or a 
              consultation on industrial automation, our team is ready to help.
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon"><Phone /></div>
                <div>
                  <h4>Call Us</h4>
                  <p>+387 33 000 000</p>
                  <p className="emergency">Emergency: +387 61 000 000</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="method-icon"><Mail /></div>
                <div>
                  <h4>Email Us</h4>
                  <p>info@mtport.ba</p>
                  <p>support@mtport.ba</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="method-icon"><MapPin /></div>
                <div>
                  <h4>Our Location</h4>
                  <p>Industrial Zone, Sarajevo</p>
                  <p>71000, Bosnia and Herzegovina</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="method-icon"><Clock /></div>
                <div>
                  <h4>Working Hours</h4>
                  <p>Mon - Fri: 08:00 - 17:00</p>
                  <p>Emergency: 24/7</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Company Name</label>
                <input type="text" placeholder="Your Company Ltd." required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="+387..." required />
              </div>
              <div className="form-group">
                <label>Service Needed</label>
                <select>
                  <option>Machine Repair</option>
                  <option>Preventive Maintenance</option>
                  <option>Automation / PLC</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Your Message</label>
                <textarea rows={5} placeholder="Tell us about your requirements..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full">Send Inquiry</button>
            </form>
          </div>
        </div>
      </section>

      <section className="map-section">
        <div className="map-placeholder">
          <span>Interactive Map - Industrial Zone, Sarajevo</span>
        </div>
      </section>

      <style>{`
        .page-header {
          background-color: var(--color-navy);
          color: white;
          padding: 4rem 0;
          text-align: center;
        }
        .page-header h1 {
          color: white;
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 5rem;
        }
        .contact-intro {
          font-size: 1.1rem;
          margin-bottom: 3rem;
          color: var(--color-text-muted);
        }
        .contact-methods {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
        }
        .contact-method {
          display: flex;
          gap: 1rem;
        }
        .method-icon {
          color: var(--color-accent);
          flex-shrink: 0;
        }
        .method-icon svg {
          width: 24px;
          height: 24px;
        }
        .contact-method h4 {
          margin-bottom: 0.5rem;
        }
        .contact-method p {
          color: var(--color-text-muted);
          font-size: 0.95rem;
        }
        .emergency {
          color: var(--color-accent) !important;
          font-weight: 700;
        }

        .contact-form-container {
          background: white;
          padding: 3rem;
          border-radius: 8px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.05);
          border: 1px solid var(--color-gray);
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .form-group label {
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--color-navy);
        }
        .form-group input, .form-group select, .form-group textarea {
          padding: 0.8rem;
          border: 1px solid #cbd5e0;
          border-radius: 4px;
          font-family: inherit;
        }
        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: var(--color-accent);
        }
        .btn-full {
          width: 100%;
          padding: 1rem;
        }

        .map-section {
          height: 400px;
          background: #e2e8f0;
        }
        .map-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-navy);
          font-weight: 700;
        }

        @media (max-width: 992px) {
          .contact-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .contact-methods { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
};

export default Contact;
