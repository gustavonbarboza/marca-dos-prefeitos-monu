import YesNo from '@/components/Ask/YesNo';
import Justify from '@/components/Ask/Justify';
import Scale from '@/components/Ask/Scale';
import TextLarge from '@/components/Ask/TextLarge';
import TextSmall from '@/components/Ask/TextSmall';
import Form from '@/components/Ask/Form';
import { Question } from '@/content/Data';

interface UseQuestionRendererProps {
  question: Question | undefined;
  currentAnswer: string;
  onSelectionChange: (selected: boolean) => void;
  onAnswerChange: (answer: string) => void;
}

export const useQuestionRenderer = ({
  question,
  currentAnswer,
  onSelectionChange,
  onAnswerChange,
}: UseQuestionRendererProps) => {

  // Função que decide qual componente renderizar baseado no tipo da pergunta
  const getQuestionComponent = () => {
    // Se não há pergunta, não renderiza nada
    if (!question) return null;

    // Props que são comuns a todos os componentes de pergunta
    const commonProps = {
      onSelectionChange, // Função para informar quando há seleção válida
      onAnswerChange,// Função para salvar a resposta
      initialValue: currentAnswer,// Valor inicial, resposta salva anteriormente
    };

    switch (question.type) {
      case 'form':
        return <Form {...commonProps} />;
      case 'yes_no':
        return <YesNo {...commonProps} />;
      case 'justify':
        return <Justify {...commonProps} />;
      case 'scale':
        return <Scale {...commonProps} />;
      case 'text_large':
        return <TextLarge {...commonProps} />;
      case 'text_small':
        return <TextSmall {...commonProps} />;
      default:
        return null; // Tipo de pergunta não reconhecido
    }
  };

  return {
    questionComponent: getQuestionComponent(), // Componente React pronto para renderizar
  };
};