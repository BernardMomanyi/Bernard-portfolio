import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { smoothScrollTo } from '../utils/animations';
import '../styles/navbar.css';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const handleThemeToggle = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    if (e.type === 'click' || (e as React.KeyboardEvent).key === 'Enter' || (e as React.KeyboardEvent).key === ' ') {
      toggleTheme();
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const [isHidden, setIsHidden] = useState(false);

  const location = useLocation();

  const navigate = useNavigate();
  
  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      // If not on home page, navigate to home page with hash
      navigate(`/#${sectionId}`);
      // Wait for navigation to complete
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          smoothScrollTo(element);
        }
      }, 100);
      setIsMobileMenuOpen(false);
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      smoothScrollTo(element);
      setIsMobileMenuOpen(false);
    }
  };
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Set mounted state to trigger animations
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Handle scroll behavior for navbar hide/show
  useEffect(() => {
    if (!isMounted) return;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Add/remove scrolled class based on scroll position
      setIsScrolled(currentScrollY > 50);
      
      // Hide navbar on scroll down, show on scroll up
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      
      lastScrollY.current = currentScrollY;
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      ref={navRef}
      className={`navbar ${isScrolled ? 'scrolled' : ''} ${isHidden ? 'hidden' : ''}`} 
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="nav-container container">
        <Link 
          to="/" 
          className="nav-logo"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault();
              scrollToSection('hero');
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && location.pathname === '/') {
              e.preventDefault();
              scrollToSection('hero');
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Scroll to top"
        >
          <img 
            src="/avatars/bernard_working.jpg" 
            alt="Bernard Momanyi" 
            className="nav-profile-image"
            width={36}
            height={36}
            loading="eager"
          />
        </Link>
        
        <div 
          id="navbar-menu"
          className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}
          role="menu"
          aria-hidden={!isMobileMenuOpen}
        >
          {['About', 'Skills', 'Projects', 'Blog', 'Testimonials', 'Contact'].map((navItem, index) => {
            const isBlog = navItem === 'Blog';
            const path = isBlog ? '/blog' : `/#${navItem.toLowerCase()}`;
            const className = `nav-link ${isActive('/blog') && isBlog ? 'active' : ''}`;
            
            return isBlog ? (
              <Link
                key={navItem}
                to="/blog"
                className={className}
                role="menuitem"
                tabIndex={isMobileMenuOpen ? 0 : -1}
                aria-current={isActive('/blog') ? 'page' : undefined}
              >
                {navItem}
              </Link>
            ) : (
              <a 
                key={navItem}
                href={path} 
                className={className}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(navItem.toLowerCase());
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    scrollToSection(navItem.toLowerCase());
                  }
                }}
                role="menuitem"
                tabIndex={isMobileMenuOpen ? 0 : -1}
                aria-current={window.location.hash === `#${navItem.toLowerCase()}` ? 'page' : undefined}
              >
                {navItem.charAt(0).toUpperCase() + navItem.slice(1)}
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <button 
            className="theme-toggle" 
            onClick={handleThemeToggle}
            onKeyDown={handleThemeToggle}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            aria-pressed={theme === 'dark'}
            tabIndex={isMobileMenuOpen ? 0 : -1}
          >
            <div className="theme-icon">
              {theme === 'light' ? '🌙' : '☀️'}
            </div>
          </button>
          
          <button 
            className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="navbar-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="hamburger-box">
              <span className="hamburger-inner"></span>
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
