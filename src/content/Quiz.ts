export type QuestionType = 
  | 'yes_no'
  | 'scale'
  | 'text_large'
  | 'text_small';

export interface Question {
  id: number;
  title: string;
  type: QuestionType;
}

export const quizQuestions: Question[] = [
  {
    id: 1,
    title: "Como você avalia a gestão atual do seu município?",
    type: "scale"
  },
  {
    id: 2, 
    title: "Você está satisfeito com os serviços públicos oferecidos?",
    type: "yes_no"
  },
  {
    id: 3,
    title: "Qual é a principal necessidade da sua cidade atualmente?",
    type: "text_large"
  },
  {
    id: 4,
    title: "Em que área você gostaria de ver mais investimentos?",
    type: "text_small"
  },
  {
    id: 5,
    title: "Você recomendaria sua cidade para outras pessoas morarem?",
    type: "yes_no"
  },
  {
    id: 6,
    title: "Deixe aqui suas sugestões para melhorar a gestão municipal:",
    type: "text_large"
  }
];

export const getQuestionById = (id: number): Question | undefined => {
  return quizQuestions.find(question => question.id === id);
};

export const isLastQuestion = (id: number): boolean => {
  return id === quizQuestions.length;
};

export const TOTAL_QUESTIONS = quizQuestions.length;
