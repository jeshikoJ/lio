import React, { useRef } from 'react';

interface ServiceCardProps {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  icon: React.ReactNode;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ num, title, desc, tags, icon }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) * 0.05;
    const rotateY = (centerX - x) * 0.05;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <div
      ref={cardRef}
      className="service-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="service-card-header">
        <div className="service-icon-container">
          {icon}
        </div>
        <div className="service-number">{num}</div>
      </div>
      <h3>{title}</h3>
      <p>{desc}</p>
      
      <div className="service-tags">
        {tags.map((tag, idx) => (
          <span key={idx} className="service-tag">{tag}</span>
        ))}
      </div>

      <div className="service-footer">
        <span className="service-learn-more">Learn Details</span>
        <div className="service-arrow-circle">
          <span className="service-arrow">→</span>
        </div>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const servicesData = [
    {
      num: '01',
      title: 'Full-Stack Development',
      desc: 'End-to-end web applications using Python, Django, React, JavaScript, and MongoDB with clean, maintainable MVC architecture.',
      tags: ['React & TS', 'Django & Python', 'MongoDB', 'MVC Architecture', 'REST Client'],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      ),
    },
    {
      num: '02',
      title: 'Cloud & DevOps',
      desc: 'AWS infrastructure (EC2, S3, IAM, VPC, RDS), CI/CD pipelines with Jenkins & GitHub Actions, Docker, Kubernetes, and Infrastructure as Code with Terraform & Ansible.',
      tags: ['AWS Cloud', 'Docker & K8s', 'CI/CD Pipelines', 'Terraform & IaC', 'Ansible'],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="16" width="20" height="5" rx="1" />
          <rect x="2" y="9" width="20" height="5" rx="1" />
          <path d="M6 18.5h.01M6 11.5h.01M18 18.5h.01M18 11.5h.01" />
          <path d="M17 5A5 5 0 0 0 8 5a6.5 6.5 0 0 0-4 6.5" />
        </svg>
      ),
    },
    {
      num: '03',
      title: 'UI/UX Design',
      desc: 'Responsive, beautiful interfaces built with React, Tailwind CSS, and modern design principles, backed by Interaction Design & Prototyping training.',
      tags: ['User Experience', 'Figma Prototyping', 'Wireframing', 'Responsive Design', 'Layout Grid'],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M21 12H3" />
          <path d="M12 3v18" />
          <circle cx="7.5" cy="7.5" r="2.5" />
          <circle cx="16.5" cy="16.5" r="2.5" />
        </svg>
      ),
    },
    {
      num: '04',
      title: 'API & Data Engineering',
      desc: 'RESTful API design, database modeling with MongoDB, and data analysis workflows using pandas & scikit-learn.',
      tags: ['RESTful APIs', 'Database Schema', 'Data Pipelines', 'pandas & sklearn', 'Data Mining'],
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" />
        </svg>
      ),
    },
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <h2>Areas of Expertise</h2>
        <div className="services-grid">
          {servicesData.map((service, idx) => (
            <ServiceCard
              key={idx}
              num={service.num}
              title={service.title}
              desc={service.desc}
              tags={service.tags}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
