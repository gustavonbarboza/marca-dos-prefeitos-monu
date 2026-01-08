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
      className={`w-full px-16 py-5 text-white font-bold text-lg uppercase transform -skew-x-12 ${
        isSelected ? 'color-purple' : 'color-red'
      }`}
    >
      <span className="transform skew-x-12 block">
        {children}
      </span>
    </button>
  );
};

export default Button;