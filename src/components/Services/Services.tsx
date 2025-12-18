import { FC } from "react";
import { motion } from "framer-motion";
import {
  Droplets,
  Shield,
  Sparkles,
  Car,
  Wrench,
  Star,
  Clock,
  CheckCircle,
  Quote,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { servicesData, pageContent, testimonialsData } from "./data";
import "./Services.css";

const Services: FC = () => {
  const iconMap = {
    Droplets: <Droplets />,
    Shield: <Shield />,
    Sparkles: <Sparkles />,
    Car: <Car />,
    Wrench: <Wrench />,
    Star: <Star />,
    Clock: <Clock />,
    CheckCircle: <CheckCircle />,
  };

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-content text-center"
          >
            <h1>{pageContent.hero.title}</h1>
            <p>{pageContent.hero.subtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-main">
        <div className="container">
          <div className="services-grid">
            {servicesData.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="service-card"
              >
                <div className="service-image">
                  <img src={service.image} alt={service.title} />
                  <div className="service-overlay">
                    <div className="service-icon">
                      {iconMap[service.iconName as keyof typeof iconMap]}
                    </div>
                  </div>
                </div>

                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <ul className="service-features">
                    {service.features.map((feature, idx) => (
                      <li key={idx}>
                        <CheckCircle size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="service-meta">
                    <div className="service-price">{service.price}</div>
                    <div className="service-duration">
                      <Clock size={16} />
                      {service.duration}
                    </div>
                  </div>

                  <a href="/contact" className="btn service-btn">
                    Book Now
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="section-header text-center"
          >
            <h2>What Our Customers Say</h2>
            <p>Real experiences from satisfied Car Culture customers</p>
          </motion.div>

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            loop={true}
            breakpoints={{
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="testimonials-swiper"
          >
            {testimonialsData.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="testimonial-card">
                  <div className="testimonial-header">
                    <div className="testimonial-avatar">
                      <img src={testimonial.image} alt={testimonial.name} />
                    </div>
                    <div className="testimonial-info">
                      <h4>{testimonial.name}</h4>
                      <p className="testimonial-location">
                        {testimonial.location}
                      </p>
                      <div className="testimonial-rating">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            fill="#ff6600"
                            color="#ff6600"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="testimonial-content">
                    <Quote className="quote-icon" size={24} />
                    <p>{testimonial.comment}</p>
                    <div className="testimonial-service">
                      Service: <span>{testimonial.service}</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="cta-content text-center"
          >
            <h2>{pageContent.cta.title}</h2>
            <p>{pageContent.cta.subtitle}</p>
            <div className="cta-buttons">
              {pageContent.cta.buttons.map((button, index) => (
                <a
                  key={index}
                  href={button.href}
                  className={`btn ${
                    button.type === "outline" ? "btn-outline" : ""
                  }`}
                >
                  {button.text}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
