import { useState } from 'react';

export interface QuizState {
  currentQuestionId: number;
  answers: Record<number, string>;
}

// Hook para gerenciar o estado do quiz
// Controla qual pergunta está ativa
// Armazena as respostas do usuário
// Fornece funções para atualizar dados

export const useQuizState = () => {
  const [currentQuestionId, setCurrentQuestionId] = useState(0);
  
  // Objeto que armazena todas as respostas {perguntaId: resposta}
  const [answers, setAnswers] = useState<Record<number, string>>({});

  // Resposta da pergunta atual (string vazia se não houver)
  const currentAnswer = answers[currentQuestionId] || '';

  // Salva ou atualiza a resposta de uma pergunta específica
  const updateAnswer = (questionId: number, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  // Navega diretamente para uma pergunta específica
  const goToQuestion = (questionId: number) => {
    setCurrentQuestionId(questionId);
  };

  return {
    currentQuestionId,     // ID da pergunta atual
    answers,              // Todas as respostas salvas
    currentAnswer,        // Resposta da pergunta atual
    updateAnswer,         // Função para salvar resposta
    goToQuestion,         // Função para ir para pergunta específica
    setCurrentQuestionId, // Função direta para mudar pergunta
  };
};