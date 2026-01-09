import { useState, useEffect } from 'react';

import Input from '@/components/Input';
import Checkbox from '@/components/Checkbox';

interface AskFormProps {
  onSelectionChange: (selected: boolean) => void;
  onAnswerChange: (answer: string) => void;
  initialValue?: string;
}

const AskForm = ({ onSelectionChange, onAnswerChange, initialValue }: AskFormProps) => {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [aceitouTermos, setAceitouTermos] = useState(false);

  // Carrega dados salvos quando voltar ao formulário
  useEffect(() => {
    if (initialValue) {
      try {
        const data = JSON.parse(initialValue);
        if (data.nome) setNome(data.nome);
        if (data.cpf) setCpf(data.cpf);
        if (data.telefone) setTelefone(data.telefone);
        if (data.email) setEmail(data.email);
        if (data.aceitouTermos !== undefined) setAceitouTermos(data.aceitouTermos);
      } catch (e) {
        console.log('Erro ao carregar dados salvos');
      }
    }
  }, [initialValue]);

  const todosCamposPreenchidos = !!nome && !!cpf && !!telefone && !!email;

  useEffect(() => {
    const formData = { nome, cpf, telefone, email, aceitouTermos };
    onAnswerChange(JSON.stringify(formData));
    onSelectionChange(todosCamposPreenchidos);
  }, [nome, cpf, telefone, email, aceitouTermos, todosCamposPreenchidos]);

  return (
    <div className='flex flex-col items-center'>
      
      <p className="text-[18px] text-center text-blue mt-2 mb-8">
        Primeiramente conte um pouco sobre você.
      </p>

      <div className='flex flex-col items-center max-w-[350px] gap-4'>
        <Input tipo="Nome" value={nome} onChange={setNome} placeholder='Nome' />
        <div className='flex gap-4'>
          <Input tipo="CPF" value={cpf} onChange={setCpf} placeholder='CPF'/>
          <Input tipo="Telefone" value={telefone} onChange={setTelefone} placeholder='Telefone' />
        </div>
        <Input tipo="E-mail" value={email} onChange={setEmail} placeholder='E-mail' />
      </div>

      <div className='mt-8'>
        <Checkbox 
          texto="Aceito receber as comunicações  do Sebrae."
          checked={aceitouTermos}
          onChange={setAceitouTermos}
        />
      </div>

    </div>
  );
};

export default AskForm;