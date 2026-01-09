import SetaVoltar from '@/assets/images/img-seta-voltar.svg';

import CircleStep from '@/assets/images/img-circle-step.svg';
import CircleStepMark from '@/assets/images/img-circle-step-mark.svg';

interface HeaderAskProps {
  id: number;
  quantity: number;
  onBack: () => void;
}

const HeaderAsk = ({ id, quantity, onBack }: HeaderAskProps) => {

  // A pergunta 0 é o formulário, então as perguntas reais começam do 1
  const realQuestions = quantity - 1; 
  const currentQuestion = id;
  const circles = Array.from({ length: realQuestions }, (_, index) => index + 1);

  return (
    <div className='w-full flex items-center justify-between px-8'>

      <div className="w-10">
        {id >= 1 && (
          <button onClick={onBack}>
            <SetaVoltar className="w-10"/>
          </button>
        )}
      </div>

      <div className='flex gap-1'>
        {circles.map((circleNumber) => (
          <div key={circleNumber}>
            {circleNumber <= currentQuestion ? (
              <CircleStepMark className="w-3 h-3" />
            ) : (
              <CircleStep className="w-3 h-3" />
            )}
          </div>
        ))}
      </div>

      <div className='flex items-center justify-center w-10 h-10 border-2 border-blue text-blue rounded-full text-[20px]'>
        {currentQuestion}
      </div>

    </div>
  );
};

export default HeaderAsk;