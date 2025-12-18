import {
  GalleryImage,
  Stat,
  Service,
  HeroContent,
  SectionHeader,
} from "../../types";

export const heroImages: string[] = [
  "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920&h=1080&fit=crop",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop",
  "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1920&h=1080&fit=crop",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&h=1080&fit=crop",
];

export const galleryImages: GalleryImage[] = [
  {
    url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    title: "Premium Detailing",
  },
  {
    url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=300&fit=crop",
    title: "Interior Cleaning",
  },
  {
    url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
    title: "Ceramic Coating",
  },
  {
    url: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop",
    title: "Paint Protection",
  },
  {
    url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
    title: "Elite Washing",
  },
  {
    url: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop",
    title: "Restoration",
  },
  {
    url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    title: "Premium Wax",
  },
  {
    url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop",
    title: "Sealant Coating",
  },
  {
    url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&h=300&fit=crop",
    title: "Wheel Care",
  },
  {
    url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop",
    title: "Engine Detail",
  },
];

export const statsData: Stat[] = [
  {
    iconName: "Users",
    number: "5000+",
    label: "Happy Customers",
  },
  {
    iconName: "Award",
    number: "10+",
    label: "Years Experience",
  },
  {
    iconName: "Star",
    number: "4.9",
    label: "Rating",
  },
  {
    iconName: "Clock",
    number: "24/7",
    label: "Support",
  },
];

export const servicesPreviewData: Service[] = [
  {
    iconName: "Droplets",
    title: "Elite Washing",
    description: "Premium foam wash with hand drying",
    features: [
      "Pre-wash inspection",
      "Snow foam application",
      "Hand wash with microfiber",
    ],
    price: "From $50",
    duration: "2-3 hours",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
  },
  {
    iconName: "Shield",
    title: "Ceramic Coating",
    description: "Long-lasting paint protection",
    features: [
      "Paint decontamination",
      "Paint correction",
      "9H ceramic coating",
    ],
    price: "From $300",
    duration: "1-2 days",
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=300&fit=crop",
  },
  {
    iconName: "Car",
    title: "Paint Protection Film",
    description: "Ultimate paint preservation",
    features: [
      "Computer-cut precision",
      "Self-healing technology",
      "Invisible protection",
    ],
    price: "From $500",
    duration: "2-3 days",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
  },
  {
    iconName: "Sparkles",
    title: "Interior Detailing",
    description: "Deep cleaning and conditioning",
    features: [
      "Vacuum & steam cleaning",
      "Leather conditioning",
      "Dashboard treatment",
    ],
    price: "From $80",
    duration: "3-4 hours",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop",
  },
];

export const heroContent: HeroContent = {
  title: "Premium Car",
  highlightText: "Detailing",
  subtitle:
    "Transform your vehicle with our professional detailing services. Experience the ultimate in automotive care and protection.",
  buttons: [
    {
      text: "Our Services",
      href: "#services",
      type: "primary",
    },
    {
      text: "View Gallery",
      href: "#gallery",
      type: "outline",
    },
  ],
};

export const sectionHeaders = {
  gallery: {
    title: "Our Work Gallery",
    subtitle: "See the transformation we bring to every vehicle",
  } as SectionHeader,
  services: {
    title: "Our Premium Services",
    subtitle: "Professional automotive care tailored to your needs",
  } as SectionHeader,
};
