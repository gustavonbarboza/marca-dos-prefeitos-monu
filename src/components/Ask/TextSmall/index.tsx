import { useState, useEffect } from 'react';
import Input from '../../Input';

interface AskTextSProps {
  onSelectionChange: (hasSelection: boolean) => void;
  onAnswerChange: (answer: string) => void;
  initialValue: string;
}

const AskTextS = ({ onSelectionChange, onAnswerChange, initialValue }: AskTextSProps) => {
  const [inputValue, setInputValue] = useState(initialValue);

  const handleInputChange = (value: string) => {
    setInputValue(value);
    onAnswerChange(value);
  };

  useEffect(() => {
    onSelectionChange(inputValue.trim() !== '');
  }, [inputValue, onSelectionChange]);

  return (
    <div className='mt-8'>
      <div className='w-[250px]'>
        <Input 
          tipo="Palavra" 
          placeholder='Descreva em uma palavra'
          value={inputValue}
          onChange={handleInputChange}
        />
      </div>
    </div>
  );
};

export default AskTextS;