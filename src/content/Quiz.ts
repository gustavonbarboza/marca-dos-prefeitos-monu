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
    title: "Antes de participar desta experiência, já conhecia a marca Sebrae?",
    type: "yes_no"
  },
  {
    id: 2, 
    title: "Você tem a intenção de iniciar ou continuar um relacionamento de cliente com o Sebrae?",
    type: "yes_no"
  },
  {
    id: 3,
    title: "De 1 a 10, em quanto você avalia esta experiência com a marca Sebrae?",
    type: "scale"
  },
  {
    id: 4,
    title: "Sua experiência foi positiva?",
    type: "yes_no"
  },
  {
    id: 5,
    title: "Use de três a cinco palavras pra descrever sua experiência nesta ação.",
    type: "text_large"
  },
  {
    id: 6,
    title: "Em uma palavra, qual é seu sentimento quando pensa na marca Sebrae?",
    type: "text_small"
  }
];

export const getQuestionById = (id: number): Question | undefined => {
  return quizQuestions.find(question => question.id === id);
};

export const isLastQuestion = (id: number): boolean => {
  return id === quizQuestions.length;
};

export const TOTAL_QUESTIONS = quizQuestions.length;
