import { Service, SectionHeader, Button } from "../../types";

export const servicesData: Service[] = [
  {
    iconName: "Droplets",
    title: "Elite Washing",
    description: "Premium foam wash with hand drying and wheel cleaning",
    features: [
      "Pre-wash inspection",
      "Snow foam application",
      "Hand wash with microfiber",
      "Wheel & tire cleaning",
      "Hand drying with chamois",
    ],
    price: "From ₹1,500",
    duration: "2-3 hours",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
  },
  {
    iconName: "Shield",
    title: "Ceramic Coating",
    description: "Long-lasting paint protection with hydrophobic properties",
    features: [
      "Paint decontamination",
      "Paint correction",
      "9H ceramic coating",
      "UV protection",
      "2-year warranty",
    ],
    price: "From ₹15,000",
    duration: "1-2 days",
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=300&fit=crop",
  },
  {
    iconName: "Car",
    title: "Paint Protection Film",
    description: "Ultimate paint preservation with self-healing technology",
    features: [
      "Computer-cut precision",
      "Self-healing technology",
      "Invisible protection",
      "Maintains resale value",
      "5-year warranty",
    ],
    price: "From ₹25,000",
    duration: "2-3 days",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
  },
  {
    iconName: "Sparkles",
    title: "Interior Detailing",
    description: "Deep cleaning and conditioning for all interior surfaces",
    features: [
      "Vacuum & steam cleaning",
      "Leather conditioning",
      "Dashboard treatment",
      "Carpet shampooing",
      "Odor elimination",
    ],
    price: "From ₹3,000",
    duration: "3-4 hours",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop",
  },
  {
    iconName: "Star",
    title: "Premium Wax Coating",
    description: "High-grade carnauba wax for superior shine and protection",
    features: [
      "Paint preparation",
      "Premium carnauba wax",
      "Hand application",
      "Deep gloss finish",
      "6-month protection",
    ],
    price: "From ₹5,000",
    duration: "4-5 hours",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
  },
  {
    iconName: "Wrench",
    title: "Car Restoration",
    description: "Complete paint correction and restoration services",
    features: [
      "Paint assessment",
      "Multi-stage polishing",
      "Scratch removal",
      "Swirl mark elimination",
      "Paint enhancement",
    ],
    price: "From ₹8,000",
    duration: "1-2 days",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop",
  },
];

export const pageContent = {
  hero: {
    title: "Our Premium Services",
    subtitle: "Professional automotive care tailored to your vehicle's needs",
  } as SectionHeader,
  cta: {
    title: "Ready to Transform Your Vehicle?",
    subtitle:
      "Book your appointment today and experience the Car Culture difference",
    buttons: [
      { text: "Book Appointment", href: "/contact", type: "primary" as const },
      { text: "Call Now", href: "tel:+919004427049", type: "outline" as const },
    ],
  },
};
export const testimonialsData = [
  {
    name: "Rajesh Kumar",
    location: "Kharghar, Navi Mumbai",
    rating: 5,
    comment:
      "Exceptional ceramic coating service! My BMW looks brand new even after 6 months. The team is professional and the results speak for themselves.",
    service: "Ceramic Coating",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Priya Sharma",
    location: "Panvel, Navi Mumbai",
    rating: 5,
    comment:
      "Amazing interior detailing work! They removed stains I thought were permanent. My car interior looks and smells like new. Highly recommended!",
    service: "Interior Detailing",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Amit Patel",
    location: "Vashi, Navi Mumbai",
    rating: 5,
    comment:
      "The PPF installation was flawless. Perfect edges, no bubbles, and the protection is incredible. Worth every rupee for my new Audi!",
    service: "Paint Protection Film",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Sneha Joshi",
    location: "Belapur, Navi Mumbai",
    rating: 5,
    comment:
      "Car Culture transformed my old Maruti completely! The restoration work is outstanding. It looks better than when I first bought it 5 years ago.",
    service: "Car Restoration",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Vikram Singh",
    location: "Seawoods, Navi Mumbai",
    rating: 5,
    comment:
      "Premium wax coating gave my Mercedes an incredible shine. The water beading effect is amazing and it's been 4 months with the same gloss!",
    service: "Premium Wax Coating",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Kavita Reddy",
    location: "CBD Belapur, Navi Mumbai",
    rating: 5,
    comment:
      "Elite wash service is top-notch! They pay attention to every detail. My Honda City has never looked this clean. Great value for money.",
    service: "Elite Washing",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
  },
];
