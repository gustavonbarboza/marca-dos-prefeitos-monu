import { useState } from 'react';

import SmallButton from '@/components/SmallButton';

const AskScale = () => {
  const [selectedOption, setSelectedOption] = useState('');

  return (
    <div className='flex flex-wrap justify-center gap-1 mt-8'>
      {[...Array(10)].map((_, i) => (
        <div key={i + 1} className='w-[28px]'>
          <SmallButton 
            isSelected={selectedOption === (i + 1).toString()} 
            onClick={() => setSelectedOption((i + 1).toString())}
          >
            {i + 1}
          </SmallButton>
        </div>
      ))}
    </div>
  );
};

export default AskScale;