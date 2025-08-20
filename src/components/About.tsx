import React from 'react';
import '../styles/about.css';

const About: React.FC = () => {
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Bernard_Momanyi_Resume.pdf';
    link.click();
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm Bernard Momanyi, a passionate technologist specializing in cybersecurity and full-stack development. 
              I build secure, scalable applications and systems that solve complex problems. With expertise in both 
              offensive and defensive security, I create robust solutions that protect digital assets while 
              delivering exceptional user experiences.
            </p>
            <p>
              As a certified cybersecurity professional (CEH, OSCP, Security+), I combine technical expertise with 
              strategic thinking to develop innovative solutions. My work spans across multiple domains including 
              web applications, cloud infrastructure, and AI-powered systems, with a focus on creating impactful 
              technology that drives business growth and social change.
            </p>
            <p>
              When I'm not securing systems or writing code, I contribute to open-source projects, 
              research emerging technologies, and mentor aspiring developers. I'm deeply passionate about 
              leveraging technology to create meaningful solutions that address real-world challenges.
            </p>
            
            <div className="about-actions">
              <button className="btn btn-primary" onClick={downloadResume}>
                📄 Download Resume
              </button>
            </div>

            <div className="about-stats">
              <div className="stat" data-aos="fade-up" data-aos-delay="100">
                <span className="stat-number">3</span>
                <span className="stat-label">Cybersecurity Certs</span>
              </div>
              <div className="stat" data-aos="fade-up" data-aos-delay="200">
                <span className="stat-number">4+</span>
                <span className="stat-label">Major Projects</span>
              </div>
              <div className="stat" data-aos="fade-up" data-aos-delay="300">
                <span className="stat-number">3+</span>
                <span className="stat-label">Years of Experience</span>
              </div>
              <div className="stat" data-aos="fade-up" data-aos-delay="400">
                <span className="stat-number">5+</span>
                <span className="stat-label">Programming Langs</span>
              </div>
            </div>
          </div>
          <div className="about-image" data-aos="fade-left" data-aos-duration="1000">
            <div className="profile-frame">
              <div className="profile-avatar" role="img" aria-label="Developer emoji">👨‍💻</div>
              <div className="profile-info">
                <h3>Bernard Momanyi</h3>
                <p>Full Stack Developer</p>
                <div className="profile-links">
                  <a href="https://github.com/BernardMomanyi" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.254-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.393.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.16 22 16.416 22 12c0-5.523-4.477-10-10-10z" fill="currentColor"/>
                    </svg>
                    GitHub
                  </a>
                  <a href="https://linkedin.com/in/ben-momanyi-320303378/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.413v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fill="currentColor"/>
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
