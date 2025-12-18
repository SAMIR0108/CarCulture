import { useEffect, useState, FC } from "react";
import { motion } from "framer-motion";
import { Star, Award, Users, Clock } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import {
  heroImages,
  galleryImages,
  statsData,
  servicesPreviewData,
  heroContent,
  sectionHeaders,
} from "./data";
import "./Home.css";

const Home: FC = () => {
  const [cleanProgress, setCleanProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = (): void => {
      const scrolled = window.scrollY;
      const maxScroll = window.innerHeight * 2;
      const progress = Math.min(scrolled / maxScroll, 1);
      setCleanProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const iconMap = {
    Users: <Users />,
    Award: <Award />,
    Star: <Star />,
    Clock: <Clock />,
  };

  const stats = statsData.map((stat) => ({
    ...stat,
    icon: iconMap[stat.iconName as keyof typeof iconMap],
  }));

  return (
    <div className="home-page">
      {/* Hero Section with Swiper */}
      <section className="home-hero">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          loop={true}
          className="home-hero-swiper"
        >
          {heroImages.map((image, index) => (
            <SwiperSlide key={index}>
              <div
                className="home-hero-slide"
                style={{ backgroundImage: `url(${image})` }}
              >
                <div className="home-hero-overlay" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="home-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="container text-center"
          >
            <h1 className="home-hero-title">
              {heroContent.title}{" "}
              <span className="home-highlight">
                {heroContent.highlightText}
              </span>
            </h1>
            <p className="home-hero-subtitle">{heroContent.subtitle}</p>
            <div className="home-hero-buttons">
              {heroContent.buttons.map((button, index) => (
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

      {/* Interactive Cleaning Section */}
      <section className="home-cleaning-demo">
        <div className="home-cleaning-stage">
          <div
            className="home-car-dirty"
            style={{ opacity: 1 - cleanProgress }}
          />
          <div className="home-car-clean" style={{ opacity: cleanProgress }} />
          <div className="home-cleaning-hud">
            <div className="home-progress-pill">Clean Progress</div>
            <div className="home-progress-bar">
              <div
                className="home-progress-fill"
                style={{ width: `${cleanProgress * 100}%` }}
              />
            </div>
            <div className="home-progress-pill">
              {Math.round(cleanProgress * 100)}%
            </div>
          </div>
          <div className="home-scroll-indicator">
            <span>Scroll to see the magic ✨</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="home-stats-section">
        <div className="container">
          <div className="home-stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="home-stat-card"
              >
                <div className="home-stat-icon">{stat.icon}</div>
                <div className="home-stat-number">{stat.number}</div>
                <div className="home-stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Carousel */}
      <section id="gallery" className="home-gallery-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="home-section-header text-center"
          >
            <h2>{sectionHeaders.gallery.title}</h2>
            <p>{sectionHeaders.gallery.subtitle}</p>
          </motion.div>

          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            navigation={true}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}
            className="home-gallery-swiper"
          >
            {galleryImages.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="home-gallery-card">
                  <img src={image.url} alt={image.title} />
                  <div className="home-gallery-overlay">
                    <h3>{image.title}</h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Services Preview Carousel */}
      <section id="services" className="home-services-preview">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="home-section-header text-center"
          >
            <h2>{sectionHeaders.services.title}</h2>
            <p>{sectionHeaders.services.subtitle}</p>
          </motion.div>

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 4000,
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
            className="home-services-swiper"
          >
            {servicesPreviewData.map((service, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="home-service-card"
                >
                  <div className="home-service-image">
                    <img src={service.image} alt={service.title} />
                  </div>
                  <div className="home-service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="home-service-features">
                      {service.features.slice(0, 2).map((feature, idx) => (
                        <span key={idx} className="feature-tag">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="home-service-footer">
                      <div className="home-service-price">{service.price}</div>
                      <a href="/contact" className="btn btn-sm">
                        Book Now
                      </a>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </div>
  );
};

export default Home;
