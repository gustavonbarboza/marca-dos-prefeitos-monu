import Layout from '@/components/Layout';

import { total_questions } from '@/content/Data';

import HeaderAsk from '@/components/HeaderAsk';
import ButtonConfirm from '@/components/ButtonConfirm';

import { useAsk } from '@/hooks/useAsk';

interface AskProps {
  onFinish?: () => void;
}

const Ask = ({ onFinish }: AskProps) => {
  const {
    question,
    hasSelection,
    questionComponent,
    handleBack,
    handleConfirm,
  } = useAsk({ onFinish });

  if (!question) {
    return <div>Pergunta não encontrada</div>;
  }

  const isFormStep = question.id === 0;

  return (
    <Layout
      floatingButton={
        hasSelection ? (
          <ButtonConfirm onClick={handleConfirm}>confirmar</ButtonConfirm>
        ) : undefined
      }
    >
      <div className='flex flex-col items-center justify-center h-full gap-8 color-green'>
        
        {!isFormStep && (
          <HeaderAsk id={question.id} quantity={total_questions} onBack={handleBack}/>
        )}

        <div className='px-6 flex flex-col items-center justify-center flex-1'>

          <h1 className="text-[28px] text-center text-blue max-w-[350px]">
            {question.title}
          </h1>

          <div key={question.id}>
            {questionComponent}
          </div>

        </div>

      </div>
    </Layout>
  );
};

export default Ask;
