import { FC, ReactNode } from "react";
import "./Card.css";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  variant?: "default" | "service" | "testimonial" | "gallery" | "before-after";
}

const Card: FC<CardProps> = ({
  children,
  className = "",
  hover = false,
  onClick,
  variant = "default",
}) => {
  const baseClasses = `card card-${variant}`;
  const hoverClass = hover ? "card-hover" : "";
  const clickableClass = onClick ? "card-clickable" : "";

  return (
    <div
      className={`${baseClasses} ${hoverClass} ${clickableClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;
