import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  isSelected?: boolean;
}

const Button = ({ children, onClick, isSelected = false }: ButtonProps) => {
  return (
    <button 
      onClick={onClick}
      className={`w-full px-2 py-2 text-white font-bold text-sm uppercase transform -skew-x-12 flex items-center justify-center ${
        isSelected ? 'color-purple' : 'color-red'
      }`}
    >
      <span className="transform skew-x-12">
        {children}
      </span>
    </button>
  );
};

export default Button;