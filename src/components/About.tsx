import React from 'react';

const About: React.FC = () => {
  return (
    <section className="about" id="about">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px', alignItems: 'center' }}>
        <div>
          <h2>Professional Profile</h2>
        </div>
        <div>
          <div className="about-text">
            <p className="lead-p">I'm a Computer Science & Engineering graduate from Bethlahem Institute of Engineering, Kanyakumari, specializing in full-stack web development and DevOps automation. With hands-on experience building scalable applications using Django, React, and Node.js alongside deploying cloud architectures on AWS, I focus on delivering efficient, high-performance software systems.</p>
          </div>
          
          <div className="about-metrics">
            <div className="metric-card">
              <div className="metric-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
                </svg>
              </div>
              <h4>Education</h4>
              <p>BE in CSE from Bethlahem Institute of Engineering</p>
            </div>
            
            <div className="metric-card">
              <div className="metric-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <h4>Internships</h4>
              <p>Developed ML prototypes & cloud architectures</p>
            </div>
            
            <div className="metric-card">
              <div className="metric-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <rect x="9" y="9" width="6" height="6" />
                  <line x1="9" y1="1" x2="9" y2="4" />
                  <line x1="15" y1="1" x2="15" y2="4" />
                  <line x1="9" y1="20" x2="9" y2="23" />
                  <line x1="15" y1="20" x2="15" y2="23" />
                  <line x1="20" y1="9" x2="23" y2="9" />
                  <line x1="20" y1="15" x2="23" y2="15" />
                  <line x1="1" y1="9" x2="4" y2="9" />
                  <line x1="1" y1="15" x2="4" y2="15" />
                </svg>
              </div>
              <h4>Specialization</h4>
              <p>DevOps automation, pipelines, and full-stack MVC</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
