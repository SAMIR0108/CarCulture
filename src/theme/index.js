// Theme Configuration - Centralized colors, spacing, and infrastructure
export const colors = {
  // Primary Colors
  primary: "#ff6600",
  primaryLight: "#ff8800",
  primaryDark: "#e55a00",

  // Background Colors
  bgPrimary: "#000",
  bgSecondary: "#0a0a0a",
  bgTertiary: "#111",
  bgCard: "rgba(255, 255, 255, 0.05)",
  bgCardHover: "rgba(255, 255, 255, 0.1)",

  // Text Colors
  textPrimary: "#fff",
  textSecondary: "#ccc",
  textMuted: "#999",

  // Accent Colors
  success: "#22c55e",
  warning: "#f59e0b",
  error: "#ef4444",

  // Overlay Colors
  overlay: "rgba(0, 0, 0, 0.5)",
  overlayLight: "rgba(0, 0, 0, 0.3)",
  overlayDark: "rgba(0, 0, 0, 0.8)",

  // Border Colors
  border: "rgba(255, 255, 255, 0.1)",
  borderHover: "rgba(255, 102, 0, 0.3)",
  borderActive: "#ff6600",
};

export const spacing = {
  xs: "5px",
  sm: "10px",
  md: "15px",
  lg: "20px",
  xl: "30px",
  xxl: "40px",
  xxxl: "60px",
  section: "80px",
};

export const borderRadius = {
  sm: "10px",
  md: "15px",
  lg: "20px",
  xl: "25px",
  round: "50%",
};

export const shadows = {
  sm: "0 2px 4px rgba(0, 0, 0, 0.1)",
  md: "0 4px 8px rgba(0, 0, 0, 0.2)",
  lg: "0 10px 30px rgba(0, 0, 0, 0.3)",
  xl: "0 20px 40px rgba(255, 102, 0, 0.2)",
};

export const typography = {
  fontFamily: '"Poppins", sans-serif',
  fontSize: {
    xs: "0.8rem",
    sm: "0.9rem",
    base: "1rem",
    lg: "1.1rem",
    xl: "1.2rem",
    "2xl": "1.5rem",
    "3xl": "2rem",
    "4xl": "2.5rem",
    "5xl": "3rem",
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
};

export const breakpoints = {
  mobile: "480px",
  tablet: "768px",
  desktop: "1024px",
  wide: "1200px",
};

export const zIndex = {
  dropdown: 10,
  sticky: 20,
  fixed: 30,
  modal: 40,
  popover: 50,
  tooltip: 60,
  navbar: 1000,
};

export const transitions = {
  fast: "0.15s ease",
  normal: "0.3s ease",
  slow: "0.5s ease",
  bounce: "0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
};

// Common CSS Variables
export const cssVariables = `
  :root {
    --color-primary: ${colors.primary};
    --color-primary-light: ${colors.primaryLight};
    --color-primary-dark: ${colors.primaryDark};
    --color-bg-primary: ${colors.bgPrimary};
    --color-bg-secondary: ${colors.bgSecondary};
    --color-bg-tertiary: ${colors.bgTertiary};
    --color-text-primary: ${colors.textPrimary};
    --color-text-secondary: ${colors.textSecondary};
    --color-text-muted: ${colors.textMuted};
    --spacing-section: ${spacing.section};
    --border-radius-md: ${borderRadius.md};
    --border-radius-lg: ${borderRadius.lg};
    --transition-normal: ${transitions.normal};
    --font-family: ${typography.fontFamily};
  }
`;
