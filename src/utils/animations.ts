// Intersection Observer for scroll animations
export const initScrollAnimations = () => {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const fadeInElements = document.querySelectorAll('.fade-in');
  const staggerItems = document.querySelectorAll('.stagger-item');

  const fadeInObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const staggerObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 100 * (index % 5)); // Stagger delay
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeInElements.forEach(el => fadeInObserver.observe(el));
  staggerItems.forEach((el, index) => {
    // Add data attribute for staggered delay
    el.setAttribute('data-delay', (index % 5).toString());
    staggerObserver.observe(el);
  });
};

// Parallax effect for hero section
export const initParallax = () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const handleScroll = () => {
    const scrollPosition = window.scrollY;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach((element: Element) => {
      const speed = parseFloat(element.getAttribute('data-speed') || '0.5');
      const yPos = -(scrollPosition * speed);
      (element as HTMLElement).style.transform = `translate3d(0, ${yPos}px, 0)`;
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  
  // Cleanup function
  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
};

// Smooth scroll to section
export const smoothScrollTo = (element: HTMLElement, duration = 800) => {
  const targetPosition = element.getBoundingClientRect().top + window.pageYOffset;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime: number | null = null;

  const animation = (currentTime: number) => {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = easeInOutQuad(
      timeElapsed,
      startPosition,
      distance,
      duration
    );
    window.scrollTo(0, run);
    if (timeElapsed < duration) requestAnimationFrame(animation);
  };

  // Easing function
  const easeInOutQuad = (t: number, b: number, c: number, d: number) => {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t + b;
    t--;
    return (-c / 2) * (t * (t - 2) - 1) + b;
  };

  requestAnimationFrame(animation);
};
