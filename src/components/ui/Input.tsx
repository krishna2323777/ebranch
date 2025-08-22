import React from 'react';
/**
 * Props for the Input component
 */
interface InputProps {
  /** Current input value */
  value: string;
  /** Function to call when input value changes */
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  /** Placeholder text to display when input is empty */
  placeholder?: string;
  /** Whether to highlight the input (e.g., for validation errors) */
  highlight?: boolean;
  /** Input type attribute */
  type?: string;
  /** Additional CSS class names */
  className?: string;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Input name attribute */
  name?: string;
  /** Input id attribute */
  id?: string;
}
/**
 * A reusable input component
 */
export const Input = ({
  value,
  onChange,
  placeholder,
  highlight = false,
  type = 'text',
  className = '',
  disabled = false,
  name,
  id
}: InputProps) => {
  // Apply border highlight if specified
  const borderClasses = highlight ? 'border-[#EA3A70]' : 'border-indigo-500/30';
  return <input type={type} className={`w-full bg-indigo-900/50 border ${borderClasses} rounded-md shadow-sm p-2 text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${className}`} value={value} onChange={onChange} placeholder={placeholder} disabled={disabled} name={name} id={id} />;
};