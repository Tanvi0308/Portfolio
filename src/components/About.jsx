import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>
      
      <div className="about-content">
        <motion.div 
          className="about-text glass-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h3>Profile Overview</h3>
          <p>
            I am a Second-year Computer Engineering student with a strong interest in learning and exploring new technologies. 
            I am passionate about programming and building practical solutions that make an impact.
          </p>
          <p>
            Eager to improve my problem-solving and development skills through continuous learning. 
            I am a quick learner who enjoys working on new ideas and applying technical knowledge in real-world situations. 
            Currently, I am looking for opportunities where I can contribute to exciting projects and continue to grow as a developer.
          </p>
          
          <div className="interests">
            <h4>Activities & Interests</h4>
            <ul>
              <li>🎨 Drawing & Sketching</li>
              <li>📈 Financial Markets</li>
              <li>🎬 Editing</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
