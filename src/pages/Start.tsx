import Layout from '@/components/Layout';

import ImgStart from '@/assets/images/img-start.svg';
import Button from '@/components/Button';


interface StartProps {
  onStart: () => void;
}

const Start = ({ onStart }: StartProps) => {
  return (
    <Layout>
      <div className='flex flex-col items-center justify-center h-full gap-8'>

        <ImgStart/>

        <h1 className="text-[36px] text-center text-blue">
          Queremos saber
          <br /><strong className="font-[800]">sua opinião</strong>
          <br />sobre essa 
          <br />experiência!
        </h1>

        <div className="w-[200px]">
          <Button variant="normal" onClick={onStart}>Iniciar</Button>
        </div>

      </div>
    </Layout>
  );
};

export default Start;