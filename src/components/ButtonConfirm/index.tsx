interface ButtonProps {
  onClick?: () => void;
}

const Button = ({ onClick }: ButtonProps) => {
  return (
    <button 
      onClick={onClick}
      className="w-full px-16 py-5 color-red text-white font-bold text-lg uppercase"
      style={{
        clipPath: 'polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)'
      }}
    >
      <span className="block">
        confirmar
      </span>
    </button>
  );
};

export default Button;