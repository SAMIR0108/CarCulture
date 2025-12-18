// Common Types
export interface NavLink {
  path: string;
  name: string;
}

export interface Button {
  text: string;
  href: string;
  type?: "primary" | "outline";
}

export interface Service {
  iconName: string;
  title: string;
  description: string;
  features: string[];
  price: string;
  duration: string;
  image: string;
}

export interface Stat {
  iconName: string;
  number: string;
  label: string;
}

export interface GalleryImage {
  url: string;
  title: string;
  category?: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
}

export interface Address {
  line1: string;
  line2: string;
  line3: string;
}

export interface CompanyInfo {
  name: string;
  description: string;
  address: Address;
  contact: ContactInfo;
  hours: {
    weekdays: string;
    weekend: string;
  };
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface HeroContent {
  title: string;
  highlightText: string;
  subtitle: string;
  buttons: Button[];
}

export interface SectionHeader {
  title: string;
  subtitle: string;
}
