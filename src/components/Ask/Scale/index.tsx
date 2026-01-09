import { useState, useEffect } from 'react';

import Button from '@/components/Button';

interface AskScaleProps {
  onSelectionChange: (hasSelection: boolean) => void;
  onAnswerChange: (answer: string) => void;
  initialValue: string;
}

const AskScale = ({ onSelectionChange, onAnswerChange, initialValue }: AskScaleProps) => {
  const [selectedOption, setSelectedOption] = useState(initialValue);

  useEffect(() => {
    onSelectionChange(selectedOption !== '');
  }, [selectedOption, onSelectionChange]);

  const handleSelect = (option: string) => {
    setSelectedOption(option);
    onAnswerChange(option);
  };

  return (
    <div className='flex flex-wrap justify-center gap-1 mt-8'>
      {[...Array(10)].map((_, i) => (
        <div key={i + 1} className='w-[28px]'>
          <Button 
            variant="small"
            isSelected={selectedOption === (i + 1).toString()} 
            onClick={() => handleSelect((i + 1).toString())}
          >
            {i + 1}
          </Button>
        </div>
      ))}
    </div>
  );
};

export default AskScale;