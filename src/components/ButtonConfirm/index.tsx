import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
}

const ButtonConfirm = ({ children, onClick }: ButtonProps) => {
  return (
    <div className='max-w-[300px]'>
      <button 
        onClick={onClick}
        className="w-full px-16 py-5 color-red text-white font-bold text-lg uppercase"
        style={{
          clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)'
        }}
      >
        <span className="block">
          {children}
        </span>
      </button>
    </div>
  );
};

export default ButtonConfirm;