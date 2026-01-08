import Layout from '@/components/Layout';

import HeaderAsk from '@/components/HeaderAsk';
import AskYorN from '@/components/AskYorN';
import AskScale from '@/components/AskScale';
import AskTextL from '@/components/AskTextL';
import AskTextS from '@/components/AskTextS';

const Ask = () => {

  return (
    <Layout>
      <div className='flex flex-col items-center justify-center h-full gap-8 color-green'>
        
        <HeaderAsk id={1} quantity={6}/>

        <div className='px-6 flex flex-col items-center justify-center flex-1'>

          <h1 className="text-[28px] text-center text-blue max-w-[350px]">
            Antes de participar desta experiência, já conhecia a marca Sebrae?
          </h1>

          {/* <AskYorN /> */}
          {/* <AskScale /> */}
          {/* <AskTextL /> */}
          <AskTextS />

        </div>

      </div>
    </Layout>
  );
};

export default Ask;