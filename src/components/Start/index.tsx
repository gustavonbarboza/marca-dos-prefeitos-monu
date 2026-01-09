import ImgStart from '@/assets/images/img-start.svg';
import Button from '@/components/Button';

const Start = () => {
  return (
      <div className='flex flex-col items-center justify-center h-full gap-8'>

        <ImgStart/>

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
  );
};

export default Start;