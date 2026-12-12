import React from 'react';

export const ThemeButton = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-6 py-2.5 rounded-[var(--radius)] font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-soft hover:shadow-medium hover:-translate-y-0.5";
  
  const variants = {
    primary: "bg-primary text-background hover:opacity-90",
    secondary: "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-background",
    accent: "bg-accent text-primary border border-primary/20 hover:border-primary",
    success: "bg-green-600 text-white hover:bg-green-700 shadow-soft",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const ThemeCard = ({ children, className = '', hover = true, ...props }) => {
  const hoverStyles = hover ? "hover:-translate-y-2 hover:shadow-medium" : "";
  return (
    <div className={`bg-card rounded-[var(--radius)] shadow-soft transition-all duration-300 border border-black/5 ${hoverStyles} ${className}`} {...props}>
      {children}
    </div>
  );
};

export const ThemeBadge = ({ children, className = '' }) => {
  return (
    <span className={`inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full ${className}`}>
      {children}
    </span>
  );
};
