import { useState } from 'react';
import { getQuestionById, total_questions } from '@/content/Data';

import YesNo from '@/components/Ask/YesNo';
import Scale from '@/components/Ask/Scale';
import TextLarge from '@/components/Ask/TextLarge';
import TextSmall from '@/components/Ask/TextSmall';
import Form from '@/components/Ask/Form';

interface UseAskProps {
  onFinish?: () => void;
}

export const useAsk = ({ onFinish }: UseAskProps = {}) => {
  const [currentQuestionId, setCurrentQuestionId] = useState(0);
  const [hasSelection, setHasSelection] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  
  const question = getQuestionById(currentQuestionId);
  const currentAnswer = answers[currentQuestionId] || '';

  // Função para salvar a pergunta
  const handleAnswerChange = (answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestionId]: answer
    }));
  };

  // Função para mostrar o botão confirmar
  const handleSelectionChange = (selected: boolean) => {
    setHasSelection(selected);
  };

  // Função para fazer o botão voltar, e ele verifica se já tinha uma resposta salva anteriormente
  const handleBack = () => {
    if (currentQuestionId > 0) {
      setCurrentQuestionId(currentQuestionId - 1);
      const previousAnswer = answers[currentQuestionId - 1];
      setHasSelection(previousAnswer !== undefined && previousAnswer !== '');
    }
  };

  // Função para avançar para a proxima pergunta
  const handleConfirm = () => {
    if (currentQuestionId < total_questions - 1) { // -1 porque o array começa em 0
      setCurrentQuestionId(currentQuestionId + 1);
      const nextAnswer = answers[currentQuestionId + 1];
      setHasSelection(nextAnswer !== undefined && nextAnswer !== '');
    } else {
      console.log('Quiz finalizado!');
      console.log('Respostas:', answers);
      if (onFinish) {
        onFinish();
      }
    }
  };

  // Função para renderizar o componente correto baseado no tipo da pergunta
  const getQuestionComponent = () => {
    if (!question) return null;

    const commonProps = {
      onSelectionChange: handleSelectionChange,
      onAnswerChange: handleAnswerChange,
      initialValue: currentAnswer,
    };

    switch (question.type) {
      case 'form':
        return <Form {...commonProps} />;
      case 'yes_no':
        return <YesNo {...commonProps} />;
      case 'scale':
        return <Scale {...commonProps} />;
      case 'text_large':
        return <TextLarge {...commonProps} />;
      case 'text_small':
        return <TextSmall {...commonProps} />;
      default:
        return null;
    }
  };

  return {
    question,
    hasSelection,
    questionComponent: getQuestionComponent(),
    handleBack,
    handleConfirm,
  };
};