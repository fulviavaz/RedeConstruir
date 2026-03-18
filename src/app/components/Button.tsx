import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function Button({ variant = 'primary', children, onClick, className = '' }: ButtonProps) {
  const baseClasses = "px-8 py-4 rounded-lg font-semibold transition-all duration-300 ease-out inline-flex items-center justify-center gap-2 min-h-[44px] relative overflow-hidden whitespace-nowrap";
  
  const variantClasses = {
    primary: "bg-[#FFC400] text-[#0A3D91] hover:shadow-[0_12px_24px_rgba(255,196,0,0.4)] hover:-translate-y-1 active:translate-y-0",
    secondary: "border-2 border-white text-white bg-white/10 backdrop-blur-sm hover:bg-white hover:text-[#0A3D91] hover:shadow-[0_8px_16px_rgba(255,255,255,0.2)]"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`${baseClasses} ${variantClasses[variant]} ${className} focus:outline-none focus:ring-4 focus:ring-[#FFC400]/50`}
      onClick={onClick}
    >
      {children}
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6 }}
        />
      )}
    </motion.button>
  );
}