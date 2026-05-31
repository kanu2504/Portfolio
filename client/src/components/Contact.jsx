import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setError('All fields are required');
      setSuccess('');
      return;
    }

    setError('');
    setSuccess('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setError('');
    setSuccess('');
  };

  return (
    <section id="contact" className="container">
      <h2 className="section-title">Get In Touch</h2>

      <div className="contact-grid">
        <div className="contact-info-panel">
          <div className="contact-card-detail glass-panel">
            <div className="contact-item">
              <div className="contact-icon-wrapper">
                <Mail size={22} />
              </div>
              <div className="contact-details">
                <h4>Email Me</h4>
                <p>kanishkajangid04@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-wrapper">
                <MapPin size={22} />
              </div>
              <div className="contact-details">
                <h4>Location</h4>
                <p>Jodhpur (Rajasthan), India</p>
              </div>
            </div>
          </div>

          <div className="contact-card-detail glass-panel" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', textAlign: 'center', fontStyle: 'italic' }}>
              "Transforming ideas into modern web experiences using HTML, CSS, Javascript, Bootstrap, PHP, MySQL, React, Node.js, Express.js, and MongoDB."
            </p>
          </div>
        </div>

        <div className="contact-form-panel glass-panel">
          {success ? (
            <div className="success-message-container">
              <div className="success-icon-wrapper">
                <CheckCircle2 size={48} />
              </div>
              <div className="success-text">
                <h3>Message Received!</h3>
                <p>{success}</p>
              </div>
              <button className="btn-secondary" onClick={handleReset} style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}>
                <RefreshCw size={16} /> Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {error && (
                <div className="form-status error">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  placeholder=""
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder=""
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input"
                  placeholder="Tell me about your project ideas..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary form-btn"
              >
                Send Message <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
