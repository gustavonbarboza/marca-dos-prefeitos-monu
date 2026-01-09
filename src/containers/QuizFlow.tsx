import { useState } from 'react';

import Start from '@/pages/Start';
import Ask from '@/pages/Ask';
import End from '@/pages/End';

type FlowStep = 'start' | 'ask' | 'end';

const QuizFlow = () => {
  const [currentStep, setCurrentStep] = useState<FlowStep>('start');

  const handleStartQuiz = () => {
    setCurrentStep('ask');
  };

  const handleFinishQuiz = () => {
    setCurrentStep('end');
  };

  switch (currentStep) {
    case 'start':
      return <Start onStart={handleStartQuiz} />;
    case 'ask':
      return <Ask onFinish={handleFinishQuiz} />;
    case 'end':
      return <End />;
    default:
      return <Start onStart={handleStartQuiz} />;
  }
};

export default QuizFlow;