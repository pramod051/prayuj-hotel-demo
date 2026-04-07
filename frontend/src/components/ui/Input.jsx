'use client';
import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, className = '', ...props }, ref) => (
  <div className="w-full">
    {label && <label className="block text-sm font-medium text-text-secondary mb-1.5">{label}</label>}
    <input
      ref={ref}
      className={`w-full bg-secondary border ${error ? 'border-red-500' : 'border-border-color'} text-white placeholder-text-muted rounded px-4 py-3 focus:outline-none focus:border-accent transition-colors ${className}`}
      {...props}
    />
    {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
  </div>
));

Input.displayName = 'Input';
export default Input;
