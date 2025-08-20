import React, { useEffect, useRef } from 'react';
import { initParallax, smoothScrollTo } from '../utils/animations';
import '../styles/animations.css';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Initialize parallax effect
    const cleanup = initParallax();
    
    // Cleanup on unmount
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      smoothScrollTo(element);
    }
  };

  return (
    <section 
      id="hero" 
      className="hero" 
      ref={heroRef}
      role="banner"
      aria-label="Introduction"
    >
      <div 
        className="hero-container parallax" 
        data-speed="0.3"
        role="region"
        aria-label="Hero content"
      >
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Bernard Momanyi</span>
          </h1>
          <h2 className="hero-subtitle">
             Full Stack Developer | Cybersecurity Expert | AI Enthusiast
          </h2>
          <p className="hero-description">
            Versatile  with expertise in full-stack development, cybersecurity, and AI/ML. 
            Certified in CEH, OSCP, and Security+ with extensive experience across multiple tech stacks. 
            Proficient in Python, JavaScript/TypeScript, React, Node.js, Django, and cloud platforms. 
            Passionate about building secure, intelligent systems that solve real-world problems.
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && scrollToSection('projects')}
              aria-label="View my projects"
            >
              View My Work
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('contact')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && scrollToSection('contact')}
              aria-label="Get in touch with me"
            >
              Get In Touch
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-placeholder parallax" data-speed="0.1">
            <div className="floating-elements">
              <div className="element element-1" title="Cybersecurity">
                <span className="emoji">🔐</span>
                <span className="skill-label">Security</span>
              </div>
              <div className="element element-2" title="Full Stack">
                <span className="emoji">💻</span>
                <span className="skill-label">Full Stack</span>
              </div>
              <div className="element element-3" title="Python">
                <span className="emoji">🐍</span>
                <span className="skill-label">Python</span>
              </div>
              <div className="element element-4" title="Automation">
                <span className="emoji">⚙️</span>
                <span className="skill-label">Automation</span>
              </div>
              <div className="element element-5" title="Cloud & DevOps">
                <span className="emoji">☁️</span>
                <span className="skill-label">DevOps</span>
              </div>
              <div className="element element-6" title="Data Science">
                <span className="emoji">📊</span>
                <span className="skill-label">Data</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator fade-in">
        <button 
          className="scroll-arrow" 
          onClick={() => scrollToSection('about')}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && scrollToSection('about')}
          aria-label="Scroll to about section"
        >
          ↓
        </button>
      </div>
    </section>
  );
};

export default Hero;
