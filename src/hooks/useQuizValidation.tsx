import { useState } from 'react';

// Controla quando o botão confirmar deve aparecer
// Valida se o usuário preencheu os campos obrigatórios
export const useQuizValidation = () => {
  // Estado que controla se o botão confirmar deve ser exibido
  const [hasSelection, setHasSelection] = useState(false);

  // Função chamada pelos componentes de pergunta para informar se há seleção válida
  const handleSelectionChange = (selected: boolean) => {
    setHasSelection(selected);
  };

  return {
    hasSelection,
    handleSelectionChange,
    setHasSelection,
  };
};