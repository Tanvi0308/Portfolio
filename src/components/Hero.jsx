import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <motion.div 
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="greeting">Hello, World! I am</h3>
        <h1 className="name">Tanvi Patil</h1>
        <h2 className="title">Computer Engineering Student & Developer</h2>
        <p className="bio">
          Passionate about programming, building practical solutions, and exploring new technologies. 
          Eager to improve problem-solving and development skills through continuous learning.
        </p>
        
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            View My Work <ArrowRight size={20} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>
      </motion.div>
      
      <motion.div 
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="glow-circle primary"></div>
        <div className="glow-circle secondary"></div>
        <div className="glass-card visual-card">
          <div className="code-snippet">
            <span className="keyword">const</span> <span className="variable">developer</span> = {'{'}
            <br/>&nbsp;&nbsp;name: <span className="string">"Tanvi Patil"</span>,
            <br/>&nbsp;&nbsp;skills: [<span className="string">"React"</span>, <span className="string">"Python"</span>, <span className="string">"Java"</span>],
            <br/>&nbsp;&nbsp;passionate: <span className="boolean">true</span>
            <br/>{'}'};
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
