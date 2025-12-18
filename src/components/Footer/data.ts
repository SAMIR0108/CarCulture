import { NavLink, CompanyInfo, SocialLink } from "../../types";

export const quickLinks: NavLink[] = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export const services: string[] = [
  "Elite Washing",
  "Ceramic Coating",
  "Paint Protection Film",
  "Interior Detailing",
  "Premium Wax Coating",
  "Car Restoration",
];

export const companyInfo: CompanyInfo = {
  name: "CAR CULTURE",
  description:
    "Mumbai's premier destination for professional automotive detailing. We combine passion, expertise, and cutting-edge technology to deliver exceptional results.",
  address: {
    line1: "Shop no. 3, GOODWILL PARADISE",
    line2: "Plot no. 24, Gharkul, Sector 15",
    line3: "Kharghar, Navi Mumbai, MH 410210",
  },
  contact: {
    phone: "+91 90044 27049",
    email: "carculture@gmail.com",
  },
  hours: {
    weekdays: "Mon-Sat: 9AM-7PM",
    weekend: "Sunday: 10AM-6PM",
  },
};

export const socialLinks: SocialLink[] = [
  { name: "Instagram", url: "#", icon: "Instagram" },
  { name: "Facebook", url: "#", icon: "Facebook" },
  { name: "Twitter", url: "#", icon: "Twitter" },
];

export const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.6306679740017!2d73.0765664!3d19.0400762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3e400cd9149%3A0x6655f1fe1d6584ac!2sCar%20Culture%20Detailing%20studio!5e0!3m2!1sen!2sin!4v1731143133000!5m2!1sen!2sin";

export const legalLinks = [
  { name: "Privacy Policy", path: "/privacy" },
  { name: "Terms of Service", path: "/terms" },
];
