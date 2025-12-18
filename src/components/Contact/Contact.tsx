import { FC, useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import "./Contact.css";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const Contact: FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ): void => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    }, 1000);
  };

  const services = [
    "Elite Washing",
    "Ceramic Coating",
    "Paint Protection Film (PPF)",
    "Interior Detailing",
    "Premium Wax Coating",
    "Car Restoration",
    "Sealant Coating",
    "Custom Package",
  ];

  const contactInfo = [
    {
      icon: <Phone />,
      title: "Phone",
      details: "+91 90044 27049",
      link: "tel:+919004427049",
    },
    {
      icon: <Mail />,
      title: "Email",
      details: "carculture@gmail.com",
      link: "mailto:carculture@gmail.com",
    },
    {
      icon: <MapPin />,
      title: "Address",
      details:
        "Shop no. 3, GOODWILL PARADISE, Plot no. 24, Gharkul, Sector 15, Kharghar, Navi Mumbai, Maharashtra 410210",
      link: "https://maps.google.com/?q=Car+Culture+Detailing+Studio",
    },
    {
      icon: <Clock />,
      title: "Hours",
      details: "Mon-Sat: 9AM-7PM, Sun: 10AM-6PM",
      link: null,
    },
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-content text-center"
          >
            <h1>Get In Touch</h1>
            <p>
              Ready to give your car the premium treatment it deserves? Contact
              us today!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="contact-form-section"
            >
              <h2>Book Your Appointment</h2>
              <p>
                Fill out the form below and we'll get back to you within 24
                hours.
              </p>

              {isSubmitted ? (
                <div className="success-message">
                  <CheckCircle size={48} />
                  <h3>Thank You!</h3>
                  <p>
                    Your message has been sent successfully. We'll contact you
                    soon!
                  </p>
                  <button className="btn" onClick={() => setIsSubmitted(false)}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service">Service Required</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your car and any specific requirements..."
                    />
                  </div>

                  <button type="submit" className="btn submit-btn">
                    <Send size={20} />
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="contact-info-section"
            >
              <h2>Contact Information</h2>
              <p>Get in touch with us through any of these channels.</p>

              <div className="contact-cards">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-card">
                    <div className="contact-icon">{info.icon}</div>
                    <div className="contact-details">
                      <h3>{info.title}</h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {info.details}
                        </a>
                      ) : (
                        <p>{info.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="action-buttons">
                  <a href="tel:+919004427049" className="btn btn-outline">
                    <Phone size={20} />
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/919004427049?text=Hi, I'm interested in your car detailing services"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn whatsapp-btn"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-header text-center"
          >
            <h2>Visit Our Studio</h2>
            <p>Located in the heart of Kharghar, Navi Mumbai</p>
          </motion.div>

          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.6306679740017!2d73.0765664!3d19.0400762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3e400cd9149%3A0x6655f1fe1d6584ac!2sCar%20Culture%20Detailing%20studio!5e0!3m2!1sen!2sin!4v1731143133000!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: "20px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-header text-center"
          >
            <h2>Frequently Asked Questions</h2>
            <p>Common questions about our services</p>
          </motion.div>

          <div className="faq-grid">
            {[
              {
                q: "How long does a typical detailing service take?",
                a: "Depending on the service, it can take anywhere from 2-8 hours. We'll provide an estimated time when you book.",
              },
              {
                q: "Do you provide pickup and delivery services?",
                a: "Yes, we offer pickup and delivery services within a 15km radius of our studio for an additional fee.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept cash, UPI, credit/debit cards, and bank transfers for your convenience.",
              },
              {
                q: "Do you offer any warranties on your services?",
                a: "Yes, we provide warranties on our ceramic coating and PPF services. Terms vary by service type.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="faq-item"
              >
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
