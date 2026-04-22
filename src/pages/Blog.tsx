import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const posts = [
    {
      title: '5 Signs Your PLC System Needs an Upgrade',
      excerpt: 'Old automation hardware can be a ticking time bomb for your production. Learn how to spot the warning signs.',
      date: 'May 12, 2026',
      author: 'Ing. Amir K.',
      category: 'Automation'
    },
    {
      title: 'The Importance of Preventive Maintenance',
      excerpt: 'Why waiting for something to break is the most expensive way to run a factory in Bosnia.',
      date: 'April 28, 2026',
      author: 'M. Vukovic',
      category: 'Maintenance'
    },
    {
      title: 'Common Hydraulic Failures and How to Fix Them',
      excerpt: 'A deep dive into hydraulic systems and the most frequent issues our technicians encounter on-site.',
      date: 'April 15, 2026',
      author: 'Ing. Amir K.',
      category: 'Machine Repair'
    },
    {
      title: 'Industry 4.0 in Bosnia: Where We Stand',
      excerpt: 'An overview of digital transformation and IoT integration in the local manufacturing sector.',
      date: 'March 30, 2026',
      author: 'CEO MTPORT',
      category: 'Insights'
    }
  ];

  return (
    <main>
      <section className="page-header">
        <div className="container">
          <h1>Industrial Insights</h1>
          <p>Maintenance tips, automation news, and industry updates.</p>
        </div>
      </section>

      <section className="section">
        <div className="container blog-grid">
          {posts.map((post, index) => (
            <article className="blog-card" key={index}>
              <div className="blog-image">
                <span>{post.category}</span>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span><Calendar size={14} /> {post.date}</span>
                  <span><User size={14} /> {post.author}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href="#" className="blog-link">Read Article <ArrowRight size={16} /></a>
              </div>
            </article>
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
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 3rem;
        }
        .blog-card {
          background: white;
          border: 1px solid var(--color-gray);
          border-radius: 8px;
          overflow: hidden;
          transition: var(--transition);
        }
        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }
        .blog-image {
          height: 200px;
          background: var(--color-navy-light);
          display: flex;
          align-items: flex-end;
          padding: 1.5rem;
        }
        .blog-image span {
          background: var(--color-accent);
          color: white;
          padding: 0.3rem 0.8rem;
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          border-radius: 4px;
        }
        .blog-content {
          padding: 2rem;
        }
        .blog-meta {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1rem;
          font-size: 0.85rem;
          color: var(--color-text-muted);
        }
        .blog-meta span {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .blog-content h3 {
          margin-bottom: 1rem;
          font-size: 1.4rem;
        }
        .blog-content p {
          color: var(--color-text-muted);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        .blog-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-navy);
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.85rem;
        }
        .blog-link:hover {
          color: var(--color-accent);
        }

        @media (max-width: 600px) {
          .blog-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
};

export default Blog;
