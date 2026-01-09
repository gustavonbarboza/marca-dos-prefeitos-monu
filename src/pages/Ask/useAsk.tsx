import { getQuestionById } from '@/content/Data';

import { useQuizState } from '@/hooks/useQuizState';
import { useQuizNavigation } from '@/hooks//useQuizNavigation';
import { useQuizValidation } from '@/hooks//useQuizValidation';
import { useQuestionRenderer } from '@/hooks//useQuestionRenderer';

interface UseAskProps {
  onFinish?: () => void;
}

export const useAsk = ({ onFinish }: UseAskProps = {}) => {
  // Gerenciamento do estado, pergunta atual, respostas salvas
  const { 
    currentQuestionId, 
    answers, 
    currentAnswer, 
    updateAnswer, 
    setCurrentQuestionId 
  } = useQuizState();

  // Validação do formulário, controle do botão confirmar
  const { 
    hasSelection, 
    handleSelectionChange, 
    setHasSelection 
  } = useQuizValidation();

  // Navegação entre perguntas, voltar/avançar/finalizar
  const { 
    handleBack, 
    handleNext 
  } = useQuizNavigation({
    currentQuestionId,
    answers,
    setCurrentQuestionId,
    setHasSelection,
    onFinish,
  });

  // Busca os dados da pergunta atual
  const question = getQuestionById(currentQuestionId);

  // Handler para quando o usuário responder uma pergunta
  const handleAnswerChange = (answer: string) => {
    updateAnswer(currentQuestionId, answer);
  };

  // Renderização do componente correto baseado no tipo da pergunta
  const { questionComponent } = useQuestionRenderer({
    question,
    currentAnswer,
    onSelectionChange: handleSelectionChange,
    onAnswerChange: handleAnswerChange,
  });

  return {
    question,
    hasSelection,       // Se deve mostrar botão confirmar
    questionComponent,  // Componente React para renderizar
    handleBack,         // Função para voltar
    handleConfirm: handleNext, // Função para confirmar/avançar (mantém nome original)
  };
};