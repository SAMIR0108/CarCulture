import { FC } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import {
  quickLinks,
  services,
  companyInfo,
  socialLinks,
  mapEmbedUrl,
  legalLinks,
} from "./data";
import "./Footer.css";

const Footer: FC = () => {
  const location = useLocation();

  return (
    <footer className="footer">
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <Link to="/">{companyInfo.name}</Link>
            </div>
            <p className="footer-description">{companyInfo.description}</p>
            <div className="social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  {social.icon === "Instagram" && <Instagram size={20} />}
                  {social.icon === "Facebook" && <Facebook size={20} />}
                  {social.icon === "Twitter" && <Twitter size={20} />}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div
            className={`footer-section ${
              quickLinks.some((link) => link.path === location.pathname)
                ? "active-section"
                : ""
            }`}
          >
            <h3>Quick Links</h3>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      isActive ? "footer-link active" : "footer-link"
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div
            className={`footer-section ${
              location.pathname === "/services" ? "active-section" : ""
            }`}
          >
            <h3>Our Services</h3>
            <ul className="footer-links">
              {services.map((service) => (
                <li key={service}>
                  <NavLink
                    to="/services"
                    className={({ isActive }) =>
                      isActive ? "footer-link active" : "footer-link"
                    }
                  >
                    {service}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin size={16} />
                <div>
                  <p>{companyInfo.address.line1}</p>
                  <p>{companyInfo.address.line2}</p>
                  <p>{companyInfo.address.line3}</p>
                </div>
              </div>

              <div className="contact-item">
                <Phone size={16} />
                <div>
                  <a href={`tel:${companyInfo.contact.phone}`}>
                    {companyInfo.contact.phone}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <Mail size={16} />
                <div>
                  <a href={`mailto:${companyInfo.contact.email}`}>
                    {companyInfo.contact.email}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <Clock size={16} />
                <div>
                  <p>{companyInfo.hours.weekdays}</p>
                  <p>{companyInfo.hours.weekend}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="footer-map">
          <iframe
            src={mapEmbedUrl}
            width="100%"
            height="250"
            style={{ border: 0, borderRadius: "15px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>
              &copy; {new Date().getFullYear()} {companyInfo.name}. All rights
              reserved.
            </p>
            <div className="footer-bottom-links">
              {legalLinks.map((link) => (
                <a key={link.path} href={link.path}>
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
