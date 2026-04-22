import React from 'react';
import { ShieldCheck, Award, Users, Target } from 'lucide-react';

const About: React.FC = () => {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <h1>About MTPORT.BA</h1>
          <p>Precision Engineering and Reliable Service Since 2010.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-intro">
          <div className="about-text">
            <h2>Your Partner in Industrial Excellence</h2>
            <p>
              MTPORT.BA was founded with a single mission: to provide the Bosnian industrial 
              sector with world-class technical support and automation expertise. We believe 
              that a strong industry is the backbone of our economy, and we are proud to 
              play our part in keeping the wheels of production turning.
            </p>
            <p>
              Our team consists of highly specialized engineers and technicians who share 
              a passion for problem-solving and technical precision. From simple mechanical 
              repairs to complex PLC-based automation systems, we approach every project 
              with the same level of dedication and professionalism.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">500+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">100%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Emergency Support</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-bg-light">
        <div className="container">
          <div className="section-title">
            <h2>Our Core Values</h2>
            <div className="underline"></div>
          </div>
          
          <div className="values-grid">
            <div className="value-card">
              <ShieldCheck size={40} className="value-icon" />
              <h3>Reliability</h3>
              <p>We do what we say we will do. When your production is at stake, you can count on us to deliver results.</p>
            </div>
            <div className="value-card">
              <Target size={40} className="value-icon" />
              <h3>Precision</h3>
              <p>In the industrial world, every millimeter and millisecond counts. We pride ourselves on the accuracy of our work.</p>
            </div>
            <div className="value-card">
              <Award size={40} className="value-icon" />
              <h3>Quality</h3>
              <p>We don't believe in quick fixes. We provide sustainable, high-quality solutions that stand the test of time.</p>
            </div>
            <div className="value-card">
              <Users size={40} className="value-icon" />
              <h3>Partnership</h3>
              <p>We don't just work for you; we work with you. We view ourselves as an extension of your maintenance team.</p>
            </div>
          </div>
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
        .about-intro {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .about-text h2 {
          font-size: 2.2rem;
          margin-bottom: 1.5rem;
        }
        .about-text p {
          font-size: 1.1rem;
          color: var(--color-text-muted);
          margin-bottom: 1.5rem;
        }
        .about-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .stat-card {
          background: var(--color-navy);
          color: white;
          padding: 2rem;
          text-align: center;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--color-accent);
        }
        .stat-label {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 2rem;
        }
        .value-card {
          background: white;
          padding: 3rem 2rem;
          text-align: center;
          border-radius: 8px;
          border-bottom: 4px solid var(--color-gray);
          transition: var(--transition);
        }
        .value-card:hover {
          transform: translateY(-5px);
          border-bottom-color: var(--color-accent);
        }
        .value-icon {
          color: var(--color-accent);
          margin-bottom: 1.5rem;
        }
        .value-card h3 {
          margin-bottom: 1rem;
        }
        .value-card p {
          color: var(--color-text-muted);
          font-size: 0.95rem;
        }

        @media (max-width: 992px) {
          .about-intro { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
};

export default About;
