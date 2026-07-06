import React from 'react';
import profileImg from '../assets/jeshiko_1.jpeg';

const Hero: React.FC = () => {
  const handleCtaClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollIndicatorClick = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Hi, I'm<br />Jeshiko</h1>
            <p>Computer Science Graduate | Full-Stack Developer | Cloud & DevOps Engineer</p>
            <button className="cta-button" onClick={handleCtaClick}>
              Start a Project
            </button>
          </div>
          <div className="hero-image">
            <img src={profileImg} alt="Jeshiko J" />
          </div>
        </div>
      </div>
      <div className="scroll-indicator" onClick={handleScrollIndicatorClick}>
        <div className="mouse-icon"></div>
      </div>
    </section>
  );
};

export default Hero;
