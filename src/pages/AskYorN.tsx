import { useState } from 'react';

import Layout from '@/components/Layout';

import HeaderAsk from '@/components/HeaderAsk';
import Button from '@/components/Button';

const AskYorN = () => {
  const [selectedOption, setSelectedOption] = useState('');

  return (
    <Layout>
      <div className='flex flex-col items-center justify-center h-full gap-8 color-green'>
        
        <HeaderAsk id={1} quantity={6}/>

        <div className='px-6 flex flex-col items-center justify-center flex-1'>

          <h1 className="text-[28px] text-center text-blue max-w-[350px]">
            Antes de participar desta experiência, já conhecia a marca Sebrae?
          </h1>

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

        </div>

      </div>
    </Layout>
  );
};

export default AskYorN;