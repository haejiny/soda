
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  onClick?: () => void;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '' 
}) => {
  const baseStyles = "neo-border-refined neo-soft-shadow font-bold px-8 py-3.5 rounded-full transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[8px_8px_0px_0px_rgba(26,26,26,1)] flex items-center justify-center gap-2 uppercase tracking-widest text-sm";
  
  const variants = {
    primary: "bg-[#FFD100] text-black hover:bg-[#ffe04d]",
    secondary: "bg-[#1a1a1a] text-white hover:bg-[#333]",
    accent: "bg-white text-black hover:bg-[#fafafa]"
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
