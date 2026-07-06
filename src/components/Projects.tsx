import React from 'react';
import projectEcommerce from '../assets/project_ecommerce.jpg';
import projectFood from '../assets/project_food.png';

interface ProjectItem {
  title: string;
  description: string;
  tech: string[];
  image: string;
  demoUrl: string;
  githubUrl: string;
}

const Projects: React.FC = () => {
  const projectsData: ProjectItem[] = [
    {
      title: 'Enterprise E-Commerce Platform',
      description: 'Designed and developed a fully functional e-commerce platform with 5+ core modules including product listing, shopping cart, user authentication, payment integration, and order management. Optimized front-end across 10+ responsive UI pages using code splitting and lazy loading, reducing page load time by 40%. Backend follows MVC architecture with 3 structured data models.',
      tech: ['Python', 'Django', 'JavaScript', 'HTML/CSS', 'MongoDB'],
      image: projectEcommerce,
      demoUrl: '#',
      githubUrl: 'https://github.com/jeshikoJ',
    },
    {
      title: 'Hotel New Born – Real-Time Food Delivery & Ordering System',
      description: 'A full-stack food ordering website built for a South Indian restaurant, featuring Twilio WhatsApp integration for order notifications, Razorpay payment links for seamless checkout, and a MongoDB backend — all shipped through a GitHub Actions CI/CD pipeline with Docker and docker-compose.',
      tech: ['Node.js/Express', 'Python/Flask', 'React', 'MongoDB', 'Docker'],
      image: projectFood,
      demoUrl: 'https://admin-ten-eta-17.vercel.app/',
      githubUrl: 'https://github.com/jeshikoJ',
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2>Featured Engineering Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project, idx) => (
            <div key={idx} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t, tIdx) => (
                    <span key={tIdx} className="tech-tag">{t}</span>
                  ))}
                </div>
                <div className="project-buttons">
                  <a href={project.demoUrl} className="project-btn">Live Demo</a>
                  <a href={project.githubUrl} className="project-btn">GitHub</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
