import Layout from '@/components/Layout';

import ImgInicio from '@/assets/images/img-inicio.svg';
import Button from '@/components/Button';

const Inicial = () => {
  return (
    <Layout>
      <div className='flex flex-col items-center justify-center h-full gap-8'>

        <ImgInicio/>

        <h1 className="text-[36px] text-center text-blue">
          Queremos saber
          <br /><strong className="font-[800]">sua opinião</strong>
          <br />sobre essa 
          <br />experiência!
        </h1>

        <div className="w-[200px]">
          <Button>Iniciar</Button>
        </div>

      </div>
    </Layout>
  );
};

export default Inicial;