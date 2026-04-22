import React from 'react';
import { Settings, Shield, Zap, Activity, Cpu, Wrench, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Machine Repair',
      icon: <Wrench size={40} />,
      desc: 'On-site mechanical and hydraulic repairs for industrial machinery, production lines, and heavy equipment.',
      benefits: ['Rapid response', 'Precision fitting', 'Original parts', 'Certified technicians']
    },
    {
      title: 'Preventive Maintenance',
      icon: <Shield size={40} />,
      desc: 'Scheduled inspections and maintenance routines to identify potential failures before they occur.',
      benefits: ['Reduced downtime', 'Lower repair costs', 'Increased safety', 'Extended asset life']
    },
    {
      title: 'Automation & PLC Systems',
      icon: <Cpu size={40} />,
      desc: 'Design, programming, and troubleshooting of PLC systems (Siemens, Allen Bradley, Omron) and HMI interfaces.',
      benefits: ['Improved efficiency', 'Process optimization', 'System integration', 'Legacy upgrades']
    },
    {
      title: 'Electrical Diagnostics',
      icon: <Zap size={40} />,
      desc: 'In-depth troubleshooting of industrial electrical systems, control panels, and sensor networks.',
      benefits: ['Fast fault finding', 'Safety compliance', 'Power quality analysis', 'Wiring optimization']
    },
    {
      title: 'Industrial Robotics',
      icon: <Activity size={40} />,
      desc: 'Maintenance and programming of industrial robotic arms and automated handling systems.',
      benefits: ['Accuracy tuning', 'Path optimization', 'Safety audits', 'End-effector repair']
    },
    {
      title: 'Consultancy',
      icon: <Settings size={40} />,
      desc: 'Technical consultation for production expansion, system upgrades, and maintenance strategy.',
      benefits: ['ROI analysis', 'Technical feasibility', 'Modernization roadmaps', 'Risk assessment']
    }
  ];

  return (
    <main>
      <section className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive technical solutions for the modern industry.</p>
        </div>
      </section>

      <section className="section">
        <div className="container services-detailed">
          {services.map((service, index) => (
            <div className="service-detail-card" key={index}>
              <div className="detail-icon">{service.icon}</div>
              <div className="detail-content">
                <h2>{service.title}</h2>
                <p>{service.desc}</p>
                <div className="detail-benefits">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="benefit-tag">
                      <ArrowRight size={14} /> {benefit}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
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
        .services-detailed {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
        }
        .service-detail-card {
          display: flex;
          gap: 2rem;
          padding: 2.5rem;
          background: white;
          border: 1px solid var(--color-gray);
          border-radius: 8px;
          transition: var(--transition);
        }
        .service-detail-card:hover {
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          border-color: var(--color-accent);
        }
        .detail-icon {
          color: var(--color-accent);
          flex-shrink: 0;
        }
        .detail-content h2 {
          margin-bottom: 1rem;
          font-size: 1.8rem;
        }
        .detail-content p {
          color: var(--color-text-muted);
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
        }
        .detail-benefits {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .benefit-tag {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--color-navy);
        }

        @media (max-width: 992px) {
          .services-detailed { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .service-detail-card { flex-direction: column; gap: 1rem; }
          .detail-benefits { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
};

export default Services;
