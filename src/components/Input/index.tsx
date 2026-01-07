interface InputProps {
  tipo: 'Nome' | 'CPF' | 'Telefone' | 'E-mail';
  value?: string;
  onChange?: (value: string) => void;
}

const Input = ({ tipo, value, onChange }: InputProps) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={tipo}
      className="w-full px-8 py-4 border-2 border-blue text-blue transform -skew-x-12 focus:outline-none"
    />
  );
};

export default Input;