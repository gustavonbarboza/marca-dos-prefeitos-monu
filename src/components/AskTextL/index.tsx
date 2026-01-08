import { useState } from 'react';

import Button from '@/components/Button';

const AskTextL = () => {
  const [selectedOption, setSelectedOption] = useState('');

  return (
    <div className='flex flex-col items-center gap-2 mt-8'>
      <div className='w-[250px] ml-[16px]'>
        <Button 
          isSelected={selectedOption === 'sim'} 
          onClick={() => setSelectedOption('sim')}
        >
          Sim
        </Button>
      </div>
      <div className='w-[250px] -ml-[16px]'>
        <Button 
          isSelected={selectedOption === 'nao'} 
          onClick={() => setSelectedOption('nao')}
        >
          Não
        </Button>
      </div>
    </div>
  );
};

export default AskTextL;