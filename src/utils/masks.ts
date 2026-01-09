// Remove todos os caracteres não numéricos
export const removeNonNumeric = (value: string): string => {
  return value.replace(/\D/g, '');
};

// Máscara do CPF
export const applyCpfMask = (value: string): string => {
  const numericValue = removeNonNumeric(value);
  
  if (numericValue.length <= 3) {
    return numericValue;
  } else if (numericValue.length <= 6) {
    return `${numericValue.slice(0, 3)}.${numericValue.slice(3)}`;
  } else if (numericValue.length <= 9) {
    return `${numericValue.slice(0, 3)}.${numericValue.slice(3, 6)}.${numericValue.slice(6)}`;
  } else {
    return `${numericValue.slice(0, 3)}.${numericValue.slice(3, 6)}.${numericValue.slice(6, 9)}-${numericValue.slice(9, 11)}`;
  }
};

// Máscara do telefone
export const applyPhoneMask = (value: string): string => {
  const numericValue = removeNonNumeric(value);
  
  if (numericValue.length <= 2) {
    return numericValue;
  } else if (numericValue.length <= 7) {
    return `(${numericValue.slice(0, 2)}) ${numericValue.slice(2)}`;
  } else if (numericValue.length <= 10) {
    return `(${numericValue.slice(0, 2)}) ${numericValue.slice(2, 6)}-${numericValue.slice(6)}`;
  } else {
    return `(${numericValue.slice(0, 2)}) ${numericValue.slice(2, 7)}-${numericValue.slice(7, 11)}`;
  }
};

export const applyMask = (value: string, tipo: string): string => {
  switch (tipo) {
    case 'CPF':
      return applyCpfMask(value);
    case 'Telefone':
      return applyPhoneMask(value);
    default:
      return value;
  }
};