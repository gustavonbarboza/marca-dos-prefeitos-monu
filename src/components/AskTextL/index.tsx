import Input from '../Input';

const AskTextL = () => {

  return (
    <div className='mt-8'>
      <div className='w-[250px]'>
        <Input tipo="texto" placeholder='Descreva em até três palavras'/>
      </div>
    </div>
  );
};

export default AskTextL;