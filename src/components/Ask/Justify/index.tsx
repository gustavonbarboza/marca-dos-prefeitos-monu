import { useState, useEffect } from 'react';

import Button from '@/components/Button';
import Input from '@/components/Input';

interface AskJustifyProps {
  onSelectionChange: (hasSelection: boolean) => void;
  onAnswerChange: (answer: string) => void;
  initialValue: string;
}

const Justify = ({ onSelectionChange, onAnswerChange, initialValue }: AskJustifyProps) => {
  const [selectedOption, setSelectedOption] = useState('');
  const [justification, setJustification] = useState('');

  useEffect(() => {
    if (initialValue) {
      try {
        const data = JSON.parse(initialValue);
        setSelectedOption(data.option || '');
        setJustification(data.justification || '');
      } catch (e) {
        setSelectedOption(initialValue);
        setJustification('');
      }
    }
  }, [initialValue]);

  useEffect(() => {
    const isComplete = selectedOption === 'sim' || (selectedOption === 'nao' && justification.trim() !== '');
    onSelectionChange(isComplete);
    
    if (isComplete) {
      onAnswerChange(JSON.stringify({
        option: selectedOption,
        justification: selectedOption === 'nao' ? justification : ''
      }));
    }
  }, [selectedOption, justification]);

  const handleSelect = (option: string) => {
    setSelectedOption(option);
    if (option === 'sim') setJustification('');
  };

  const handleJustificationChange = (value: string) => setJustification(value);

  return (
    <div className='flex flex-col items-center gap-2 mt-8'>
      
      {selectedOption !== 'nao' && (
        <>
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
        </>
      )}

      {selectedOption === 'nao' && (
        <div className='w-[280px]'>
          <Input 
            tipo="texto" 
            value={justification}
            onChange={handleJustificationChange}
            placeholder="Conte-nos o que poderia ter sido diferente..."
          />
        </div>
      )}
      
    </div>
  );
};

export default Justify;