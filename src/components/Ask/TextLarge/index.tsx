import { useState, useEffect } from 'react';
import Input from '../../Input';

interface AskTextLProps {
  onSelectionChange: (hasSelection: boolean) => void;
  onAnswerChange: (answer: string) => void;
  initialValue: string;
}

const AskTextL = ({ onSelectionChange, onAnswerChange, initialValue }: AskTextLProps) => {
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
          tipo="texto" 
          placeholder='Descreva em até três palavras'
          value={inputValue}
          onChange={handleInputChange}
        />
      </div>
    </div>
  );
};

export default AskTextL;