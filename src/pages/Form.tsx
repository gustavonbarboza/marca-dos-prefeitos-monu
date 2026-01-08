import { useState } from 'react';

import Layout from '@/components/Layout';

import SetaVoltar from '@/assets/images/img-seta-voltar.svg';
import Input from '@/components/Input';
import Checkbox from '@/components/Checkbox';
import ButtonConfirm from '@/components/ButtonConfirm';

const Form = () => {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [aceitouTermos, setAceitouTermos] = useState(false);

  const todosCamposPreenchidos = nome && cpf && telefone && email;

  const handleConfirm = () => {
    console.log({
      nome,
      cpf,
      telefone,
      email,
      aceitouTermos
    });
  };

  return (
    <Layout
      floatingButton={
        todosCamposPreenchidos ? (
          <ButtonConfirm onClick={handleConfirm}>confirmar</ButtonConfirm>
        ) : undefined
      }
    >
      <div className='flex flex-col items-center h-full gap-4 color-green'>

        <div className='w-full'>
          <button className='pl-8'>
            <SetaVoltar className="w-10"/>
          </button>
        </div>

        <div className='px-6'>

          <div className='flex flex-col items-center mb-8'>
            <h1 className="text-[36px] text-center text-blue max-w-[300px]">Vamos dar início à sua jornada!</h1>
            <p className="text-[18px] text-center text-blue mt-2">Primeiramente conte um pouco sobre você.</p>
          </div>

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

      </div>
    </Layout>
  );
};

export default Form;

