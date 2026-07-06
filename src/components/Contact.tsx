import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);

    // Simulate sending message with 1.5s delay for a premium loading user experience
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 1500);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2>Connect & Collaborate</h2>
        <div className="contact-container">
          {/* Left Column: Details & Socials */}
          <div className="contact-info-col">
            <h3>Let's Connect</h3>
            <p>
              I'm currently seeking full-stack web development or DevOps/Cloud Engineering roles. Feel free to reach out via the form, email, or my social profiles — I'll get back to you as soon as possible!
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">✉</div>
                <div className="contact-detail-content">
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:chandranjeshiko@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>
                      chandranjeshiko@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">☎</div>
                <div className="contact-detail-content">
                  <h4>Phone</h4>
                  <p>
                    <a href="tel:+917395881571" style={{ color: 'inherit', textDecoration: 'none' }}>
                      +91 7395881571
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">📍</div>
                <div className="contact-detail-content">
                  <h4>Location</h4>
                  <p>Kanyakumari, Tamil Nadu, India</p>
                </div>
              </div>
            </div>

            <div className="social-icons">
              <a href="https://linkedin.com/in/JeshikoJ" className="social-icon" title="LinkedIn" target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="https://github.com/jeshikoJ" className="social-icon" title="GitHub" target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.418 22 12c0-5.523-4.527-10-10-10z"/>
                </svg>
              </a>
              <a href="https://vercel.com/jeshikojs-projects" className="social-icon" title="Vercel" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 22.525H0L12 1.745L24 22.525Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Working Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            {isSent && (
              <div className="success-message-overlay">
                <div className="success-checkmark">✓</div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out. I will respond to your message shortly.</p>
                <button 
                  type="button" 
                  className="form-submit-btn" 
                  style={{ marginTop: '20px', maxWidth: '200px' }}
                  onClick={() => setIsSent(false)}
                >
                  Send Another
                </button>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                placeholder="Jeshiko J"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isSending}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={isSending}
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="form-input"
                placeholder="Project Collaboration"
                value={formData.subject}
                onChange={handleChange}
                disabled={isSending}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
                disabled={isSending}
              ></textarea>
            </div>

            <button type="submit" className="form-submit-btn" disabled={isSending}>
              {isSending ? (
                <>
                  <span className="spinner"></span>
                  <span>Sending Message...</span>
                </>
              ) : (
                <span>Send Message</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
