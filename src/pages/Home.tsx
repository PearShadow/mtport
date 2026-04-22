import React from 'react';
import { Settings, Shield, Zap, Clock, ArrowRight, MessageSquare, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1>Industrial Machine Repair & Automation Solutions</h1>
            <p>
              Bosnia's leading experts in industrial maintenance. We provide fast response, 
              precision engineering, and reliable automation services to keep your production running.
            </p>
            <div className="hero-btns">
              <Link to="/contact" className="btn btn-primary">Request Service</Link>
              <Link to="/contact" className="btn btn-outline">Contact Us</Link>
            </div>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* Services Overview */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Our Specialized Services</h2>
            <div className="underline"></div>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon"><Settings size={40} /></div>
              <h3>Machine Repair</h3>
              <p>Expert mechanical repair for industrial equipment and heavy machinery with minimal downtime.</p>
              <Link to="/services" className="service-link">Learn More <ArrowRight size={16} /></Link>
            </div>
            
            <div className="service-card">
              <div className="service-icon"><Shield size={40} /></div>
              <h3>Preventive Maintenance</h3>
              <p>Structured maintenance programs designed to prevent costly breakdowns and extend equipment life.</p>
              <Link to="/services" className="service-link">Learn More <ArrowRight size={16} /></Link>
            </div>
            
            <div className="service-card">
              <div className="service-icon"><Zap size={40} /></div>
              <h3>Automation & PLC</h3>
              <p>Modernizing production lines with advanced PLC systems and industrial automation solutions.</p>
              <Link to="/services" className="service-link">Learn More <ArrowRight size={16} /></Link>
            </div>

            <div className="service-card">
              <div className="service-icon"><Zap size={40} /></div>
              <h3>Electrical Diagnostics</h3>
              <p>Comprehensive electrical fault finding and diagnostics for complex industrial systems.</p>
              <Link to="/services" className="service-link">Learn More <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-bg-light">
        <div className="container why-grid">
          <div className="why-content">
            <div className="section-title" style={{textAlign: 'left'}}>
              <h2>Why Choose MTPORT?</h2>
              <div className="underline" style={{margin: '0'}}></div>
            </div>
            <p className="why-text">
              We understand that every minute of production downtime costs you money. 
              Our team is dedicated to providing the highest quality technical support 
              in the shortest possible time.
            </p>
            
            <div className="features">
              <div className="feature">
                <Clock className="feature-icon" />
                <div>
                  <h4>Fast Response Times</h4>
                  <p>On-site service within hours for emergency repairs.</p>
                </div>
              </div>
              <div className="feature">
                <Shield className="feature-icon" />
                <div>
                  <h4>Experienced Technicians</h4>
                  <p>Highly skilled engineers with decades of combined experience.</p>
                </div>
              </div>
              <div className="feature">
                <Settings className="feature-icon" />
                <div>
                  <h4>Industrial-Grade Tools</h4>
                  <p>Using the latest diagnostic and repair technology.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="why-image">
            <div className="image-placeholder">
              <span>Industrial Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Trusted by Industry Leaders</h2>
            <div className="underline"></div>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>"MTPORT saved our production line during a critical failure. Their technicians arrived fast and solved the issue within hours."</p>
              <div className="testimonial-author">
                <strong>— Production Manager, MetalWork Ltd.</strong>
              </div>
            </div>
            <div className="testimonial-card">
              <p>"The PLC automation upgrade they implemented increased our efficiency by 25%. Highly professional team."</p>
              <div className="testimonial-author">
                <strong>— CEO, BosniaFood Processing</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="cta-strip">
        <div className="container cta-container">
          <h2>Need urgent repair or technical consultation?</h2>
          <div className="cta-actions">
            <a href="tel:+38733000000" className="btn btn-primary btn-large">
              <Phone size={20} style={{marginRight: '10px'}} /> Call Now
            </a>
            <Link to="/contact" className="btn btn-outline btn-large">
              <MessageSquare size={20} style={{marginRight: '10px'}} /> Request Quote
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .hero {
          height: 80vh;
          min-height: 500px;
          background-image: url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070');
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: center;
          color: white;
        }
        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, rgba(10,25,47,0.9) 0%, rgba(10,25,47,0.4) 100%);
          z-index: 1;
        }
        .hero-container {
          position: relative;
          z-index: 2;
        }
        .hero-content {
          max-width: 700px;
        }
        .hero-content h1 {
          font-size: 3.5rem;
          color: white;
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }
        .hero-content p {
          font-size: 1.2rem;
          margin-bottom: 2.5rem;
          color: #e2e8f0;
        }
        .hero-btns {
          display: flex;
          gap: 1.5rem;
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .service-card {
          padding: 3rem 2rem;
          background: white;
          border: 1px solid var(--color-gray);
          border-bottom: 4px solid var(--color-navy);
          transition: var(--transition);
        }
        .service-card:hover {
          transform: translateY(-10px);
          border-bottom-color: var(--color-accent);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .service-icon {
          color: var(--color-accent);
          margin-bottom: 1.5rem;
        }
        .service-card h3 {
          margin-bottom: 1rem;
          font-size: 1.5rem;
        }
        .service-card p {
          color: var(--color-text-muted);
          margin-bottom: 1.5rem;
        }
        .service-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          color: var(--color-navy);
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 1px;
        }
        .service-link:hover {
          color: var(--color-accent);
        }

        .why-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .why-text {
          font-size: 1.1rem;
          margin-bottom: 2.5rem;
          color: var(--color-text-muted);
        }
        .features {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .feature {
          display: flex;
          gap: 1.5rem;
        }
        .feature-icon {
          color: var(--color-accent);
          flex-shrink: 0;
          width: 32px;
          height: 32px;
        }
        .feature h4 {
          margin-bottom: 0.3rem;
        }
        .why-image {
          height: 100%;
          min-height: 400px;
        }
        .image-placeholder {
          width: 100%;
          height: 100%;
          background: var(--color-navy);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          color: white;
          font-weight: 700;
          font-size: 1.5rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          border-bottom: 8px solid var(--color-accent);
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        .testimonial-card {
          background: var(--color-gray-light);
          padding: 2.5rem;
          border-radius: 8px;
          font-style: italic;
          position: relative;
        }
        .testimonial-author {
          margin-top: 1.5rem;
          font-style: normal;
          color: var(--color-navy);
        }

        .cta-strip {
          background-color: var(--color-navy);
          color: white;
          padding: 4rem 0;
          text-align: center;
        }
        .cta-container h2 {
          color: white;
          margin-bottom: 2rem;
          font-size: 2rem;
        }
        .cta-actions {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
        }
        .btn-large {
          padding: 1rem 2.5rem;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
        }

        @media (max-width: 992px) {
          .hero-content h1 { font-size: 2.5rem; }
          .why-grid { grid-template-columns: 1fr; }
          .testimonials-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .hero-btns, .cta-actions { flex-direction: column; }
          .hero-content h1 { font-size: 2rem; }
        }
      `}</style>
    </main>
  );
};

export default Home;
