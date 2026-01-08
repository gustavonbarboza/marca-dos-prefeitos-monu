import Layout from '@/components/Layout';
import { total_questions } from '@/content/Form';
import HeaderAsk from '@/components/HeaderAsk';
import Button from '@/components/Button';
import { useAsk } from '@/hooks/useAsk';

const Ask = () => {
  const {
    question,
    hasSelection,
    questionComponent,
    handleBack,
    handleConfirm,
  } = useAsk();

  if (!question) {
    return <div>Pergunta não encontrada</div>;
  }

  return (
    <Layout>
      <div className='flex flex-col items-center justify-center h-full gap-8 color-green'>
        
        <HeaderAsk id={question.id} quantity={total_questions} onBack={handleBack}/>

        <div className='px-6 flex flex-col items-center justify-center flex-1'>

          <h1 className="text-[28px] text-center text-blue max-w-[350px]">
            {question.title}
          </h1>

          <div key={question.id}>
            {questionComponent}
          </div>

        </div>

        {hasSelection && (
          <div className='fixed bottom-4 right-4 z-50'>
            <div className='max-w-[300px]'>
              <Button onClick={handleConfirm}>Confirmar</Button>
            </div>
          </div>
        )}

      </div>
    </Layout>
  );
};

export default Ask;
