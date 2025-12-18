import { NavLink, Button } from "../../types";

export const navLinks: NavLink[] = [
  { path: "/", name: "Home" },
  { path: "/gallery", name: "Gallery" },
  { path: "/services", name: "Services" },
  { path: "/about", name: "About" },
  { path: "/contact", name: "Contact" },
];

export const brandName = "CAR CULTURE";

export const ctaButton: Button = {
  text: "Book Now",
  href: "/contact",
  type: "primary",
};
