import { useState } from 'react';
import { getQuestionById, total_questions } from '@/content/Form';

import AskYorN from '@/components/AskYorN';
import AskScale from '@/components/AskScale';
import AskTextL from '@/components/AskTextL';
import AskTextS from '@/components/AskTextS';
import AskForm from '@/components/AskForm';

export const useAsk = () => {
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
      // Aqui você pode adicionar lógica para navegar para a página de fim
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
        return <AskForm {...commonProps} />;
      case 'yes_no':
        return <AskYorN {...commonProps} />;
      case 'scale':
        return <AskScale {...commonProps} />;
      case 'text_large':
        return <AskTextL {...commonProps} />;
      case 'text_small':
        return <AskTextS {...commonProps} />;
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