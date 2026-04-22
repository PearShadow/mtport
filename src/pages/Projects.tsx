import React from 'react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Automated Bottling Line Upgrade',
      client: 'BeverageCo Bosnia',
      category: 'Automation',
      problem: 'Frequent downtime due to outdated PLC controls and mechanical wear.',
      solution: 'Replaced legacy controls with Siemens S7-1500, synchronized conveyor motors, and installed new sensors.',
      result: '30% increase in production speed and 95% reduction in unplanned downtime.'
    },
    {
      title: 'Hydraulic Press Restoration',
      client: 'SteelFab Jelah',
      category: 'Machine Repair',
      problem: 'Severe hydraulic leaks and loss of pressure affecting metal forming quality.',
      solution: 'Complete seal replacement, pump refurbishment, and hydraulic fluid system purification.',
      result: 'Press restored to original specification with improved pressure stability.'
    },
    {
      title: 'Facility Maintenance Program',
      client: 'AutoParts Sarajevo',
      category: 'Maintenance',
      problem: 'Reactive maintenance approach causing unpredictable production halts.',
      solution: 'Implemented a comprehensive preventive maintenance schedule with digital logging.',
      result: 'Maintenance costs reduced by 15% annually and zero major breakdowns in 12 months.'
    },
    {
      title: 'Packaging Robot Integration',
      client: 'PharmaTech BIH',
      category: 'Robotics',
      problem: 'Manual packaging process was slow and prone to errors.',
      solution: 'Integrated a 6-axis robotic arm for high-speed precision sorting and packaging.',
      result: 'Packaging capacity doubled with 100% accuracy in sorting.'
    }
  ];

  return (
    <main>
      <section className="page-header">
        <div className="container">
          <h1>Case Studies</h1>
          <p>Real-world solutions for complex industrial challenges.</p>
        </div>
      </section>

      <section className="section">
        <div className="container projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-header">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p className="project-client">{project.client}</p>
              </div>
              <div className="project-body">
                <div className="project-step">
                  <strong>Problem:</strong>
                  <p>{project.problem}</p>
                </div>
                <div className="project-step">
                  <strong>Solution:</strong>
                  <p>{project.solution}</p>
                </div>
                <div className="project-step">
                  <strong>Result:</strong>
                  <p className="highlight">{project.result}</p>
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
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(450px, 1fr));
          gap: 3rem;
        }
        .project-card {
          background: white;
          border: 1px solid var(--color-gray);
          border-radius: 8px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: var(--transition);
        }
        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.1);
          border-color: var(--color-accent);
        }
        .project-header {
          padding: 2.5rem;
          background: var(--color-navy);
          color: white;
        }
        .project-header h3 {
          color: white;
          font-size: 1.5rem;
          margin: 0.5rem 0;
        }
        .project-category {
          color: var(--color-accent);
          font-weight: 800;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .project-client {
          color: #a0aec0;
          font-size: 0.9rem;
        }
        .project-body {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .project-step strong {
          display: block;
          color: var(--color-navy);
          margin-bottom: 0.3rem;
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 0.5px;
        }
        .project-step p {
          color: var(--color-text-muted);
          line-height: 1.5;
        }
        .highlight {
          color: var(--color-navy) !important;
          font-weight: 700;
          border-left: 3px solid var(--color-accent);
          padding-left: 1rem;
        }

        @media (max-width: 600px) {
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
};

export default Projects;
