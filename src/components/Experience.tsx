import React from 'react';

interface InternshipExperience {
  role: string;
  company: string;
  location: string;
  duration: string;
  bullets: string[];
  technologies: string[];
}

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  skills: string[];
  verificationUrl: string;
}

const Experience: React.FC = () => {
  const experiences: InternshipExperience[] = [
    {
      role: 'Software Development Intern',
      company: 'Crescent Infotech',
      location: 'Nagercoil, Tamil Nadu',
      duration: 'June 2024 – August 2024',
      bullets: [
        'Developed 3+ intelligent software prototypes applying machine learning and data processing concepts, reducing manual data handling time by approximately 30%.',
        'Completed end-to-end software development workflows across 2 project cycles, translating specifications into modular code structures.',
        'Collaborated with a team of 5 developers to build, test, and debug data-driven full-stack web solutions.',
      ],
      technologies: ['Python', 'Django', 'MongoDB', 'REST APIs', 'scikit-learn', 'Git'],
    },
    {
      role: 'Software Engineering Intern (1-Day Intensive)',
      company: 'Kaashiv Infotech',
      location: 'Chennai, Tamil Nadu',
      duration: 'July 2023 (1 Day)',
      bullets: [
        'Participated in an intensive one-day industrial internship program focusing on enterprise web application structure and cloud server configurations.',
        'Gained hands-on exposure to deployment strategies on cloud instances and real-time development environments.',
        'Explored team workflow architectures, version control systems, and collaborative development tools.',
      ],
      technologies: ['Python', 'AWS Cloud', 'Git / GitHub', 'RESTful API Concept'],
    },
  ];

  const certifications: Certification[] = [
    {
      title: 'Enterprise IT Systems & Cloud Infrastructure Training',
      issuer: 'Srishti Innovative Computer Systems (Technopark, Trivandrum)',
      date: 'March 27, 2024',
      credentialId: 'SIAC8363',
      skills: ['Enterprise IT Infrastructure', 'Software Dev Methodologies', 'Technopark Ecosystem'],
      verificationUrl: '#',
    },
    {
      title: 'Full-Stack Web Development Certification',
      issuer: 'NoviTech R&D',
      date: 'July 2024',
      credentialId: 'Novi-WD-2024-839',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Django', 'MVC Architecture'],
      verificationUrl: '#',
    },
    {
      title: 'Advanced Data Science & Machine Learning Specialization',
      issuer: 'VEI Technologies',
      date: 'August 2024',
      credentialId: 'VEI-DS-ML-902',
      skills: ['Python', 'pandas', 'scikit-learn', 'Data Visualization'],
      verificationUrl: '#',
    },
    {
      title: 'Python Full-Stack Web Engineering Certification',
      issuer: 'E-MAX',
      date: 'September 2024',
      credentialId: 'EMX-PYFS-2024-114',
      skills: ['Python', 'Django', 'REST APIs', 'Database Modeling'],
      verificationUrl: '#',
    },
    {
      title: 'Interaction Design & UX/UI Product Styling Certification',
      issuer: 'Feather',
      date: 'October 2024',
      credentialId: 'FTH-ID-UX-703',
      skills: ['UX Wireframing', 'Figma Prototyping', 'Micro-animations', 'A/B Testing'],
      verificationUrl: '#',
    },
    {
      title: 'Cloud Architecture & DevOps Systems Engineering',
      issuer: 'SLA',
      date: 'November 2024',
      credentialId: 'SLA-DOPS-AWS-651',
      skills: ['AWS EC2/S3/RDS', 'Docker & Kubernetes', 'Jenkins & GitHub Actions', 'Terraform'],
      verificationUrl: '#',
    },
    {
      title: 'Advanced Data Science & Analytics Engineering',
      issuer: 'IAMAI (Internet and Mobile Association of India)',
      date: 'December 2024',
      credentialId: 'IAMAI-DS-2024-411',
      skills: ['Statistical Modeling', 'Predictive Analytics', 'Data Preprocessing'],
      verificationUrl: '#',
    },
  ];

  return (
    <section className="experience" id="experience">
      <div className="container">
        <h2>Professional Experience</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {experiences.map((exp, idx) => (
            <div key={idx} className="experience-card">
              <div className="experience-title-row">
                <h3>{exp.role} — {exp.company}</h3>
                <span className="experience-date">{exp.duration}</span>
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '15px', fontWeight: '500' }}>
                {exp.location}
              </div>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.8', marginBottom: '20px' }}>
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} style={{ marginBottom: '10px' }}>{bullet}</li>
                ))}
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>Key Technologies:</span>
                {exp.technologies.map((tech, tIdx) => (
                  <span 
                    key={tIdx} 
                    style={{ 
                      fontSize: '11px', 
                      background: 'rgba(123, 97, 255, 0.1)', 
                      border: '1px solid var(--border)', 
                      borderRadius: '6px', 
                      padding: '4px 10px', 
                      color: 'var(--text-secondary)' 
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h3 className="certs-heading">Credentials & Certifications</h3>
        <div className="certs-grid">
          {certifications.map((cert, index) => (
            <div 
              key={index} 
              className="cert-card"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="cert-header">
                <div className="cert-issuer">{cert.issuer}</div>
                <h4 className="cert-title">{cert.title}</h4>
              </div>
              <div className="cert-meta">
                <span>Issued: {cert.date}</span>
                <span className="cert-id">ID: {cert.credentialId}</span>
              </div>
              <div className="cert-skills">
                {cert.skills.map((skill, sIdx) => (
                  <span key={sIdx}>{skill}</span>
                ))}
              </div>
              <div className="cert-footer">
                <a href={cert.verificationUrl} className="cert-link">
                  Verify Credential <span>&rarr;</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
