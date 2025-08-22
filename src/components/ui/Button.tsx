import React from 'react';
/**
 * Props for the Button component
 */
interface ButtonProps {
  /** Button text or content */
  children: React.ReactNode;
  /** Button style variant */
  variant?: 'primary' | 'secondary';
  /** Function to call when button is clicked */
  onClick?: () => void;
  /** Additional CSS class names */
  className?: string;
  /** Button type attribute */
  type?: 'button' | 'submit' | 'reset';
  /** Whether the button is disabled */
  disabled?: boolean;
}
/**
 * A reusable button component with different style variants
 */
export const Button = ({
  children,
  variant = 'primary',
  onClick,
  className = '',
  type = 'button',
  disabled = false
}: ButtonProps) => {
  // Base classes for all button variants
  const baseClasses = 'px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors';
  // Variant-specific classes
  const variantClasses = {
    primary: 'bg-[#EA3A70] text-white hover:bg-[#EA3A70]/90 disabled:bg-[#EA3A70]/50 disabled:cursor-not-allowed',
    secondary: 'bg-indigo-900/50 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-800/50 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed'
  };
  return <button type={type} className={`${baseClasses} ${variantClasses[variant]} ${className}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>;
};