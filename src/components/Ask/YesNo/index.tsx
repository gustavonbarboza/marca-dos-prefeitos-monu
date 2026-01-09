import { useState, useEffect } from 'react';

import Button from '@/components/Button';

interface AskYorNProps {
  onSelectionChange: (hasSelection: boolean) => void;
  onAnswerChange: (answer: string) => void;
  initialValue: string;
}

const AskYorN = ({ onSelectionChange, onAnswerChange, initialValue }: AskYorNProps) => {
  const [selectedOption, setSelectedOption] = useState(initialValue);

  useEffect(() => {
    onSelectionChange(selectedOption !== '');
  }, [selectedOption, onSelectionChange]);

  const handleSelect = (option: string) => {
    setSelectedOption(option);
    onAnswerChange(option);
  };

  return (
    <div className='flex flex-col items-center gap-2 mt-8'>
      <div className='w-[250px] ml-[16px]'>
        <Button 
          variant="normal"
          isSelected={selectedOption === 'sim'} 
          onClick={() => handleSelect('sim')}
        >
          Sim
        </Button>
      </div>
      <div className='w-[250px] -ml-[16px]'>
        <Button 
          variant="normal"
          isSelected={selectedOption === 'nao'} 
          onClick={() => handleSelect('nao')}
        >
          Não
        </Button>
      </div>
    </div>
  );
};

export default AskYorN;