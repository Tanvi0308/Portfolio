import React from 'react';
import { Mail, MapPin, Linkedin, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      
      <motion.div 
        className="contact-container glass-card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="contact-info">
          <h3>Let's Connect</h3>
          <p>Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!</p>
          
          <div className="info-items">
            <div className="info-item">
              <MapPin className="info-icon" />
              <div>
                <h4>Location</h4>
                <p>Jalgaon, Maharashtra, India 425001</p>
              </div>
            </div>
            
            <div className="info-item">
              <Mail className="info-icon" />
              <div>
                <h4>Email</h4>
                <p>tanvipatil3434@gmail.com</p>
              </div>
            </div>
          </div>
          
          <div className="social-links">
            <a href="https://github.com/Tanvi0308" target="_blank" rel="noopener noreferrer" className="social-icon"><Github size={24} /></a>
            <a href="https://www.linkedin.com/in/tanvi-patil-66b93b317" target="_blank" rel="noopener noreferrer" className="social-icon"><Linkedin size={24} /></a>
          </div>
        </div>
        
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <textarea rows="5" placeholder="Your Message" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;
