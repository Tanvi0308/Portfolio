import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["C", "Java", "Python", "JavaScript"]
    },
    {
      title: "Web Technologies",
      skills: ["HTML", "CSS", "React"]
    },
    {
      title: "Database & Tools",
      skills: ["MongoDB", "SQL", "Git & Github"]
    },
    {
      title: "Core Competencies",
      skills: ["DSA", "Problem Solving", "Communication"]
    },
    {
      title: "Languages Spoken",
      skills: ["English (Full Professional)", "Hindi (Full Professional)", "Marathi (Full Professional)", "German (Elementary)"]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">My Skills</h2>
      
      <div className="skills-container">
        {skillCategories.map((category, idx) => (
          <motion.div 
            key={idx} 
            className="skill-category glass-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <h3>{category.title}</h3>
            <div className="skills-grid">
              {category.skills.map((skill, index) => (
                <div key={index} className="skill-badge">
                  <span className="skill-dot"></span>
                  {skill}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
