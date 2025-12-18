import { FC } from "react";
import { motion } from "framer-motion";
import { Award, Users, Clock, Shield, Star, CheckCircle } from "lucide-react";
import "./About.css";

const About: FC = () => {
  const stats = [
    { icon: <Users />, number: "5000+", label: "Happy Customers" },
    { icon: <Award />, number: "10+", label: "Years Experience" },
    { icon: <Star />, number: "4.9", label: "Average Rating" },
    { icon: <Clock />, number: "24/7", label: "Customer Support" },
  ];

  const features = [
    {
      icon: <Shield />,
      title: "Premium Quality",
      desc: "We use only the finest products and techniques",
    },
    {
      icon: <Award />,
      title: "Expert Team",
      desc: "Certified professionals with years of experience",
    },
    {
      icon: <CheckCircle />,
      title: "Satisfaction Guaranteed",
      desc: "100% satisfaction or your money back",
    },
    {
      icon: <Clock />,
      title: "Quick Service",
      desc: "Efficient service without compromising quality",
    },
  ];

  const teamMembers = [
    {
      name: "Rajesh Kumar",
      role: "Founder & Master Detailer",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&face=1",
      experience: "15+ years",
    },
    {
      name: "Priya Sharma",
      role: "Interior Specialist",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&face=1",
      experience: "8+ years",
    },
    {
      name: "Amit Patel",
      role: "Ceramic Coating Expert",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&face=1",
      experience: "10+ years",
    },
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="hero-content"
            >
              <h1>About Car Culture</h1>
              <p>
                Founded in 2014, Car Culture has been Mumbai's premier
                destination for professional automotive detailing.
              </p>
              <div className="hero-buttons">
                <a href="/contact" className="btn">
                  Get Started
                </a>
                <a href="/gallery" className="btn btn-outline">
                  View Our Work
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-image"
            >
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
                alt="Car Culture Studio"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="stat-card"
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="feature-card"
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="team-card"
              >
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="role">{member.role}</p>
                  <p className="experience">{member.experience}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
