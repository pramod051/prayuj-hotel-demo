'use client';
import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-accent text-primary hover:bg-accent-light shadow-gold hover:shadow-gold-lg',
  secondary: 'bg-secondary text-white hover:bg-tertiary border border-border-color',
  outline: 'bg-transparent text-accent border border-accent hover:bg-accent hover:text-primary',
  danger: 'bg-red-600/20 text-red-400 border border-red-600/40 hover:bg-red-600/30',
  ghost: 'bg-transparent text-text-secondary hover:text-white hover:bg-white/5',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const Button = forwardRef(({ children, variant = 'primary', size = 'md', className = '', loading, disabled, ...props }, ref) => (
  <motion.button
    ref={ref}
    whileTap={{ scale: 0.97 }}
    disabled={disabled || loading}
    className={`inline-flex items-center justify-center gap-2 font-semibold rounded transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    {...props}
  >
    {loading && (
      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    )}
    {children}
  </motion.button>
));

Button.displayName = 'Button';
export default Button;
