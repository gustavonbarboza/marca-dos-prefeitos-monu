import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
}

const Button = ({ children, onClick }: ButtonProps) => {
  return (
    <button 
      onClick={onClick}
      className="w-full px-16 py-5 color-red text-white font-bold text-lg uppercase transform -skew-x-12"
    >

      <span className="transform skew-x-12 block">
        {children}
      </span>

    </button>
  );
};

export default Button;