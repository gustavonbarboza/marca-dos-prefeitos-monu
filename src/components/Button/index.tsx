import { ReactNode } from 'react';

type ButtonVariant = 'normal' | 'small' | 'confirm';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  isSelected?: boolean;
  variant?: ButtonVariant;
}

const Button = ({ 
  children, 
  onClick, 
  isSelected = false, 
  variant = 'normal' 
}: ButtonProps) => {

  const getButtonStyles = () => {
    switch (variant) {
      case 'small':
        return {
          className: `w-full px-2 py-2 text-white font-bold text-sm uppercase transform -skew-x-12 flex items-center justify-center ${
            isSelected ? 'color-purple' : 'color-red'
          }`,
          spanClassName: 'transform skew-x-12',
          wrapper: null
        };

      case 'confirm':
        return {
          className: 'w-full px-16 py-5 color-red text-white font-bold text-lg uppercase',
          spanClassName: 'block',
          wrapper: 'max-w-[300px]',
          style: {
            clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)'
          }
        };

      case 'normal':
      default:
        return {
          className: `w-full px-16 py-5 text-white font-bold text-lg uppercase transform -skew-x-12 ${
            isSelected ? 'color-purple' : 'color-red'
          }`,
          spanClassName: 'transform skew-x-12 block',
          wrapper: null
        };
    }
  };

  const styles = getButtonStyles();

  const buttonElement = (
    <button 
      onClick={onClick}
      className={styles.className}
      style={styles.style}
    >
      <span className={styles.spanClassName}>
        {children}
      </span>
    </button>
  );

  // Se tem wrapper, envolver o botão
  if (styles.wrapper) {
    return (
      <div className={styles.wrapper}>
        {buttonElement}
      </div>
    );
  }

  return buttonElement;
};

export default Button;