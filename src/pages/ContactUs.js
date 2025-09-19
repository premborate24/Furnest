import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from 'react-icons/fi';
import styles from './ContactUs.module.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: <FiMail />,
      title: 'Email Us',
      details: 'hello@artisanfurnishings.com',
      description: 'Send us an email anytime'
    },
    {
      icon: <FiPhone />,
      title: 'Call Us',
      details: '+1 (555) 123-4567',
      description: 'Mon-Fri 9AM-6PM EST'
    },
    {
      icon: <FiMapPin />,
      title: 'Visit Us',
      details: '123 Furniture Street, Design District, NY 10001',
      description: 'Our showroom is open to visitors'
    },
    {
      icon: <FiClock />,
      title: 'Business Hours',
      details: 'Mon-Fri: 9AM-6PM, Sat: 10AM-4PM',
      description: 'Closed Sundays'
    }
  ];

  return (
    <div className={styles.contactPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>Get in Touch</h1>
            <p>
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className={styles.contactInfo}>
        <div className="container">
          <div className={styles.contactGrid}>
            {contactInfo.map((info, index) => (
              <div key={index} className={styles.contactCard}>
                <div className={styles.contactIcon}>
                  {info.icon}
                </div>
                <h3>{info.title}</h3>
                <p className={styles.contactDetails}>{info.details}</p>
                <p className={styles.contactDescription}>{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactContent}>
            {/* Contact Form */}
            <div className={styles.contactForm}>
              <h2>Send us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className={`btn btn-primary ${styles.submitButton}`}>
                  <FiSend />
                  Send Message
                </button>
              </form>
            </div>

            {/* Map/Additional Info */}
            <div className={styles.additionalInfo}>
              <h2>Visit Our Showroom</h2>
              <div className={styles.mapPlaceholder}>
                <div className={styles.mapContent}>
                  <FiMapPin />
                  <p>Interactive Map Coming Soon</p>
                  <p>123 Furniture Street<br />Design District, NY 10001</p>
                </div>
              </div>

              <div className={styles.showroomInfo}>
                <h3>Showroom Experience</h3>
                <ul>
                  <li>See and feel our furniture in person</li>
                  <li>Get expert design consultation</li>
                  <li>Custom ordering available</li>
                  <li>Free parking available</li>
                </ul>
              </div>

              <div className={styles.faqSection}>
                <h3>Quick Answers</h3>
                <div className={styles.faqItem}>
                  <h4>Do you offer delivery?</h4>
                  <p>Yes, we offer delivery nationwide. Free delivery on orders over $500.</p>
                </div>
                <div className={styles.faqItem}>
                  <h4>What's your return policy?</h4>
                  <p>We offer a 30-day return policy on most items. Custom orders are final sale.</p>
                </div>
                <div className={styles.faqItem}>
                  <h4>Do you offer assembly service?</h4>
                  <p>Yes, professional assembly is available for an additional fee.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;