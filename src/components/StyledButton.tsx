import React from 'react';
import { motion } from 'framer-motion';

interface StyledButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const StyledButton: React.FC<StyledButtonProps> = ({ children, ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: '0 0 15px #FFD700' }}
      whileTap={{ scale: 0.95 }}
      className="bg-gold text-dark font-bold font-display py-3 px-8 rounded-2xl transition-all duration-300"
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default StyledButton;
