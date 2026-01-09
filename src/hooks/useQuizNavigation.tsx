import { total_questions } from '@/content/Data';

interface UseQuizNavigationProps {
  currentQuestionId: number;
  answers: Record<number, string>;
  setCurrentQuestionId: (id: number) => void;
  setHasSelection: (hasSelection: boolean) => void;
  onFinish?: () => void;
}

export const useQuizNavigation = ({
  currentQuestionId,
  answers,
  setCurrentQuestionId,
  setHasSelection,
  onFinish,
}: UseQuizNavigationProps) => {

  // Verifica se pode voltar (não está na primeira pergunta)
  const canGoBack = currentQuestionId > 0;
  
  // Verifica se é a última pergunta do quiz
  const isLastQuestion = currentQuestionId >= total_questions - 1;

  // Função para voltar à pergunta anterior
  const handleBack = () => {
    if (canGoBack) {
      setCurrentQuestionId(currentQuestionId - 1);
      // Verifica se a pergunta anterior já tem resposta salva
      const previousAnswer = answers[currentQuestionId - 1];
      setHasSelection(previousAnswer !== undefined && previousAnswer !== '');
    }
  };

  // Função para avançar para próxima pergunta ou finalizar
  const handleNext = () => {
    if (isLastQuestion) {
      // Se for a última pergunta, finaliza o quiz
      console.log('Quiz finalizado!');
      console.log('Respostas:', answers);
      if (onFinish) {
        onFinish();
      }
    } else {
      // Se não, vai para a próxima pergunta
      setCurrentQuestionId(currentQuestionId + 1);
      // Verifica se a próxima pergunta já tem resposta salva
      const nextAnswer = answers[currentQuestionId + 1];
      setHasSelection(nextAnswer !== undefined && nextAnswer !== '');
    }
  };

  return {
    canGoBack,
    isLastQuestion,
    handleBack,
    handleNext,
  };
};