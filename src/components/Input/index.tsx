import { applyMask } from '@/utils/masks';

interface InputProps {
  tipo: 'Nome' | 'CPF' | 'Telefone' | 'E-mail' | 'texto' | 'Palavra';
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

const Input = ({ tipo, value, placeholder, onChange }: InputProps) => {
  // Função para lidar com mudanças no input aplicando máscara quando necessário
  const handleChange = (newValue: string) => {
    const maskedValue = applyMask(newValue, tipo);
    
    onChange?.(maskedValue);
  };

  // Para campos de texto longo (textarea)
  if (tipo === 'texto') {
    return (
      <textarea
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full px-8 py-4 border-2 border-blue text-blue transform -skew-x-12 focus:outline-none resize-none"
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => handleChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-8 py-4 border-2 border-blue text-blue transform -skew-x-12 focus:outline-none"
    />
  );
};

export default Input;