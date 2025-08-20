import React, { useState } from 'react';
import '../styles/projects.css';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt?: string;
  liveUrl: string;
  githubUrl: string;
  behanceUrl?: string;
  dribbbleUrl?: string;
  featured: boolean;
  category: 'web' | 'mobile' | 'design' | 'fullstack' | 'automation';
  year: number;
}

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});

  const handleImageLoad = (id: number) => {
    setLoadedImages(prev => ({
      ...prev,
      [id]: true
    }));
  };

  const projects: Project[] = [
    {
      id: 1,
      title: 'Advanced Web Crawler with Analytics',
      description: 'Developed a high-performance web crawler with support for distributed crawling, rate limiting, and content analysis. The crawler features a modular architecture, allowing for custom data extraction pipelines and storage backends. Implemented anti-bot detection bypass techniques and proxy rotation for robust data collection.',
      technologies: ['Python', 'Scrapy', 'MongoDB', 'Redis', 'Docker', 'Celery'],
      image: '🕷️',
      imageAlt: 'Web Crawler Project',
      liveUrl: '#',
      githubUrl: 'https://github.com/BernardMomani/web-crawler',
      featured: true,
      category: 'automation',
      year: 2024
    },
    {
      id: 2,
      title: 'Cybersecurity Threat Intelligence Platform',
      description: 'Developed a comprehensive threat intelligence platform with real-time monitoring, vulnerability assessment, and automated incident response capabilities. Implemented secure authentication and data encryption following OWASP guidelines.',
      technologies: ['Python', 'Django', 'React', 'Elasticsearch', 'Docker'],
      image: '🛡️',
      liveUrl: '#',
      githubUrl: 'https://github.com/BernardMomanyi',
      featured: true,
      category: 'web',
      year: 2025
    },
    {
      id: 3,
      title: 'Automated Sacco Loaning System',
      description: 'Developed custom admin panel, loan automation logic, and user access controls for financial inclusion. Integrated analytics for loans, payments, and borrower behavior using Django.',
      technologies: ['Django', 'PostgreSQL', 'Python', 'Fintech'],
      image: '🏦',
      liveUrl: '#',
      githubUrl: 'https://github.com/BernardMomanyi',
      featured: true,
      category: 'fullstack',
      year: 2024
    },
    {
      id: 4,
      title: 'Secure Social Media Automation Suite',
      description: 'Built a secure automation platform with advanced anti-detection mechanisms and encrypted data handling. Features include behavioral analysis, proxy rotation, and security auditing tools to ensure compliance with platform policies.',
      technologies: ['Python', 'Selenium', 'OAuth 2.0', 'AES-256', 'Docker'],
      image: '🤖',
      liveUrl: '#',
      githubUrl: 'https://github.com/BernardMomanyi',
      featured: true,
      category: 'automation',
      year: 2025
    },
    {
      id: 5,
      title: 'Secure Community Management Platform',
      description: 'Full-stack community management system with role-based access control, secure messaging, and end-to-end encryption. Implemented security best practices including CSRF protection, XSS prevention, and secure session management.',
      technologies: ['React', 'Node.js', 'MongoDB', 'JWT', 'OAuth'],
      image: '🔐',
      liveUrl: '#',
      githubUrl: 'https://github.com/BernardMomanyi',
      featured: true,
      category: 'web',
      year: 2024
    },
    {
      id: 6,
      title: 'Secure Transport & Logistics Platform',
      description: 'End-to-end encrypted logistics solution with real-time GPS tracking, secure communication channels, and blockchain-based documentation. Features include secure API integrations and compliance with data protection regulations.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Blockchain', 'WebSockets'],
      image: '🔒',
      liveUrl: '#',
      githubUrl: 'https://github.com/BernardMomanyi',
      featured: true,
      category: 'fullstack',
      year: 2024
    },
    {
      id: 7,
      title: 'Secure E-Procurement System',
      description: 'Enterprise-grade procurement platform with multi-factor authentication, role-based access control, and secure payment processing. Features include automated security audits and compliance with PCI-DSS standards.',
      technologies: ['Angular', 'Spring Security', 'PostgreSQL', 'OAuth 2.0', 'Docker'],
      image: '💳',
      liveUrl: '#',
      githubUrl: 'https://github.com/BernardMomanyi',
      featured: true,
      category: 'web',
      year: 2024
    },
    {
      id: 8,
      title: 'Secure Point of Sale & Inventory System',
      description: 'PCI-DSS compliant POS system with end-to-end encryption, secure payment processing, and real-time inventory tracking. Features include fraud detection and secure offline mode with data synchronization.',
      technologies: ['Vue.js', 'Django', 'PostgreSQL', 'Stripe API', 'JWT'],
      image: '💻',
      liveUrl: '#',
      githubUrl: 'https://github.com/BernardMomanyi',
      featured: true,
      category: 'fullstack',
      year: 2024
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'fullstack', name: 'Full Stack' },
    { id: 'web', name: 'Web Apps' },
    { id: 'automation', name: 'Automation' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="project-filters">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(category.id)}
              aria-label={`Filter projects by ${category.name}`}
              aria-pressed={activeFilter === category.id}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className={`project-card ${project.featured ? 'featured' : ''}`}>
              <div className="project-image">
                <div 
                  className={`project-icon ${loadedImages[project.id] ? 'loaded' : 'loading'}`}
                  aria-hidden="true"
                >
                  <span role="img" aria-hidden="true">{project.image}</span>
                  {!loadedImages[project.id] && (
                    <div className="image-placeholder" aria-hidden="true" />
                  )}
                </div>
                <div className="project-year">{project.year}</div>
                {project.image.startsWith('http') || project.image.startsWith('/') ? (
                  <img 
                    src={project.image} 
                    alt={project.imageAlt || project.title}
                    loading="lazy"
                    onLoad={() => handleImageLoad(project.id)}
                    className={`project-image-real ${loadedImages[project.id] ? 'loaded' : ''}`}
                  />
                ) : (
                  <div className="project-emoji">
                    <span role="img" aria-hidden="true">{project.image}</span>
                  </div>
                )}
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a 
                    href={project.liveUrl} 
                    className="project-link live" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} live demo`}
                  >
                    <span role="img" aria-hidden="true">🌐</span> Live Demo
                  </a>
                  <a 
                    href={project.githubUrl} 
                    className="project-link github" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label="View source code on GitHub"
                  >
                    <span role="img" aria-hidden="true">📁</span> View Code
                  </a>
                  {project.behanceUrl && (
                    <a 
                      href={project.behanceUrl} 
                      className="project-link behance" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label="View on Behance"
                    >
                      <span role="img" aria-hidden="true">🎨</span> Behance
                    </a>
                  )}
                  {project.dribbbleUrl && (
                    <a 
                      href={project.dribbbleUrl} 
                      className="project-link dribbble" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label="View on Dribbble"
                    >
                      <span role="img" aria-hidden="true">🎯</span> Dribbble
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
