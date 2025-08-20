import React from 'react';
import '../styles/skills.css';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      name: 'Programming & DSA',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'C++', level: 85 },
        { name: 'Java', level: 80 },
        { name: 'JavaScript/TypeScript', level: 85 },
        { name: 'Data Structures', level: 90 },
        { name: 'Algorithms', level: 90 },
        { name: 'Competitive Programming', level: 85 }
      ]
    },
    {
      name: 'AI/ML & Data Science',
      skills: [
        { name: 'Machine Learning', level: 85 },
        { name: 'Deep Learning', level: 80 },
        { name: 'Neural Networks', level: 80 },
        { name: 'TensorFlow', level: 80 },
        { name: 'PyTorch', level: 75 },
        { name: 'NLP', level: 75 },
        { name: 'Computer Vision', level: 70 }
      ]
    },
    {
      name: 'Frameworks & Technologies',
      skills: [
        { name: 'Django/Flask', level: 88 },
        { name: 'React/Next.js', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'Docker', level: 85 },
        { name: 'Kubernetes', level: 75 },
        { name: 'AWS/GCP', level: 80 },
        { name: 'Git', level: 90 }
      ]
    },
    {
      name: 'Cybersecurity & Specializations',
      skills: [
        { name: 'CEH', level: 95 },
        { name: 'OSCP', level: 90 },
        { name: 'Security+', level: 95 },
        { name: 'Penetration Testing', level: 90 },
        { name: 'Threat Analysis', level: 88 },
        { name: 'Cryptography', level: 85 },
        { name: 'Network Security', level: 90 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-content">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="skill-category">
              <h3 className="category-title">{category.name}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ '--skill-level': `${skill.level}%` } as React.CSSProperties}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
