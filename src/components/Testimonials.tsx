import React from 'react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Senior Product Manager",
      company: "TechCorp Solutions",
      content: "Bernard is an exceptional developer who consistently delivers high-quality solutions. His attention to detail and problem-solving skills have been invaluable to our team. He's not just a coder, but a true partner in product development.",
      avatar: "👩‍💼",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "CTO",
      company: "StartupXYZ",
      content: "Working with Bernard was a game-changer for our startup. He built our entire MVP in record time while maintaining code quality and scalability. His technical expertise and business understanding make him stand out.",
      avatar: "👨‍💻",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "UX Designer",
      company: "Design Studio Pro",
      content: "Bernard's frontend skills are outstanding. He understands design principles and translates them into pixel-perfect implementations. His collaborative approach and communication skills make him a pleasure to work with.",
      avatar: "🎨",
      rating: 5
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Project Manager",
      company: "Enterprise Solutions Inc.",
      content: "Bernard managed complex full-stack projects with ease. His systematic approach, documentation skills, and ability to mentor junior developers have made him an asset to our organization.",
      avatar: "👨‍💼",
      rating: 5
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`star ${index < rating ? 'filled' : ''}`}>
        {index < rating ? '⭐' : '☆'}
      </span>
    ));
  };

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2 className="section-title">What People Say</h2>
        <p className="section-subtitle">
          Testimonials from colleagues, clients, and collaborators
        </p>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  {testimonial.avatar}
                </div>
                <div className="testimonial-info">
                  <h3 className="testimonial-name">{testimonial.name}</h3>
                  <p className="testimonial-role">{testimonial.role}</p>
                  <p className="testimonial-company">{testimonial.company}</p>
                </div>
                <div className="testimonial-rating">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
              <div className="testimonial-content">
                <p>"{testimonial.content}"</p>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonials-cta">
          <p>Ready to work together?</p>
          <button className="btn btn-primary" onClick={() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}>
            Let's Connect
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
