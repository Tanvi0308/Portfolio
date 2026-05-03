import React from 'react';
import { GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import './Experience.css';

const Experience = () => {
  const education = [
    {
      degree: "B.Tech. Computer Engineering",
      institution: "R.C. Patel Institute of Technology",
      duration: "Pursuing",
      description: "Focusing on software development, data structures, and modern computing technologies."
    },
    {
      degree: "HSC (Arts, Commerce and Science)",
      institution: "DNCVP College Jalgaon",
      duration: "07/2022 - 03/2024",
      description: "Completed Higher Secondary Certificate with a strong foundation."
    },
    {
      degree: "SSC (CBSE Pattern)",
      institution: "Thepade Global Learning School",
      duration: "06/2021 - 04/2022",
      description: "Completed Secondary School Certificate."
    }
  ];

  return (
    <section id="education" className="experience-section">
      <h2 className="section-title">Education</h2>
      
      <div className="timeline-container">
        <div className="timeline">
          {education.map((item, index) => (
            <motion.div 
              key={index} 
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-dot">
                <GraduationCap size={20} />
              </div>
              <div className="timeline-content glass-card">
                <div className="timeline-header">
                  <h3>{item.degree}</h3>
                  <span className="duration">{item.duration}</span>
                </div>
                <h4 className="institution">{item.institution}</h4>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
