import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

const Button = ({ 
  children, 
  variant = "primary", 
  size = "md",
  className,
  ...props 
}: ButtonProps) => {
  const baseStyles = "font-medium rounded-full transition-all duration-300 inline-flex items-center justify-center";
  
  const variants = {
    primary: "bg-sand text-white hover:bg-sand/90 shadow-lg hover:shadow-xl",
    secondary: "bg-dark text-white hover:bg-dark/90",
    outline: "border-2 border-sand text-sand hover:bg-sand hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;



