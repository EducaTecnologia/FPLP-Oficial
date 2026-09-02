
import React, { useState } from 'react';
import { UserPlus, Home, Award, FileText, CheckCircle, ArrowRight, CreditCard, Shield, Info, X } from 'lucide-react';

type CheckoutType = 'athlete' | 'entity' | null;

const Affiliation: React.FC = () => {
  const [checkout, setCheckout] = useState<CheckoutType>(null);
  const [step, setStep] = useState(1);

  const startCheckout = (type: CheckoutType) => {
    setCheckout(type);
    setStep(1);
    window.scrollTo(0, 0);
  };

  const closeCheckout = () => setCheckout(null);

  const CheckoutFlow = () => {
    const isAthlete = checkout === 'athlete';
    const price = isAthlete ? 'R$ 120,00' : 'R$ 450,00';
    const title = isAthlete ? 'Filiação de Atleta' : 'Filiação de Entidade';

    return (
      <div className="fixed inset-0 z-[100] bg-gray-900/95 overflow-y-auto p-4 md:p-10">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
          <div className="bg-fplp-blue p-6 md:p-8 text-white flex justify-between items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-oswald font-bold uppercase">{title}</h2>
              <p className="text-sm opacity-80">Passo {step} de 3 - {step === 1 ? 'Identificação' : step === 2 ? 'Documentação' : 'Pagamento'}</p>
            </div>
            <button onClick={closeCheckout} className="hover:bg-white/20 p-2 rounded-full"><X size={24} /></button>
          </div>

          <div className="p-6 md:p-10">
            {step === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500">Nome Completo {isAthlete ? '' : 'da Entidade'}</label>
                    <input type="text" className="w-full border p-3 rounded" placeholder="Ex: João da Silva" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500">{isAthlete ? 'CPF' : 'CNPJ'}</label>
                    <input type="text" className="w-full border p-3 rounded" placeholder="000.000.000-00" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500">E-mail</label>
                    <input type="email" className="w-full border p-3 rounded" placeholder="atleta@exemplo.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500">WhatsApp</label>
                    <input type="text" className="w-full border p-3 rounded" placeholder="(91) 99999-9999" />
                  </div>
                </div>
                <button onClick={() => setStep(2)} className="w-full bg-fplp-red text-white py-4 rounded font-bold uppercase flex items-center justify-center">
                  Próximo Passo <ArrowRight className="ml-2" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div className="bg-blue-50 p-4 border-l-4 border-fplp-blue flex items-start space-x-3">
                  <Info className="text-fplp-blue shrink-0" size={20} />
                  <p className="text-sm text-fplp-blue font-semibold">Anexe fotos nítidas dos seus documentos originais.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="border-2 border-dashed rounded-lg p-6 text-center space-y-2 hover:bg-gray-50 cursor-pointer">
                    <FileText className="mx-auto text-gray-400" />
                    <span className="block text-xs font-bold uppercase">Documento ID</span>
                  </div>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center space-y-2 hover:bg-gray-50 cursor-pointer">
                    <Award className="mx-auto text-gray-400" />
                    <span className="block text-xs font-bold uppercase">Atestado</span>
                  </div>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center space-y-2 hover:bg-gray-50 cursor-pointer">
                    <Home className="mx-auto text-gray-400" />
                    <span className="block text-xs font-bold uppercase">Residência</span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="w-1/3 border py-4 rounded font-bold uppercase">Voltar</button>
                  <button onClick={() => setStep(3)} className="w-2/3 bg-fplp-red text-white py-4 rounded font-bold uppercase">Ir para Pagamento</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-10">
                <div className="flex justify-between items-center border-b pb-6">
                  <div>
                    <h3 className="text-xl font-bold">Total a pagar:</h3>
                    <p className="text-xs text-gray-500 uppercase">Anuidade {new Date().getFullYear()}</p>
                  </div>
                  <span className="text-4xl font-oswald font-bold text-fplp-blue">{price}</span>
                </div>
                
                <div className="space-y-6">
                  <h4 className="font-bold flex items-center"><CreditCard className="mr-2" /> Método de Pagamento</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="border-2 border-fplp-blue p-4 rounded-lg text-center font-bold">Cartão de Crédito</button>
                    <button className="border-2 border-gray-100 p-4 rounded-lg text-center font-bold text-gray-400">PIX (Indisponível)</button>
                  </div>
                  <div className="space-y-4">
                    <input type="text" className="w-full border p-4 rounded" placeholder="Número do Cartão" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" className="border p-4 rounded" placeholder="MM/AA" />
                      <input type="text" className="border p-4 rounded" placeholder="CVV" />
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded flex items-center text-green-700 space-x-3">
                   <Shield size={20} />
                   <span className="text-xs font-bold uppercase">Ambiente Seguro e Criptografado</span>
                </div>

                <button onClick={() => { alert('Processando sua filiação... Em breve você receberá um e-mail de confirmação!'); closeCheckout(); }} className="w-full bg-green-600 text-white py-5 rounded-lg font-oswald font-bold text-2xl uppercase shadow-xl hover:bg-green-700 transition-all">
                  Finalizar e Pagar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="pb-20">
      {checkout && <CheckoutFlow />}
      
      {/* Header */}
      <div className="bg-fplp-red text-white py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h1 className="text-4xl md:text-6xl font-oswald font-bold uppercase mb-4">Filiação</h1>
          <p className="text-xl opacity-90 max-w-2xl">Faça parte da Federação oficial e garanta seu lugar nos rankings estaduais e nacionais.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Athlete Card */}
          <div className="bg-white border border-gray-100 shadow-xl rounded-2xl overflow-hidden hover:border-fplp-blue transition-colors group">
             <div className="bg-fplp-blue p-8 text-white">
                <UserPlus size={48} className="mb-4" />
                <h2 className="text-3xl font-oswald font-bold uppercase">Filiação de Atleta</h2>
             </div>
             <div className="p-8 space-y-6">
                <p className="text-gray-600">Para atletas individuais que buscam competir oficialmente e ter seu currículo esportivo validado pela FPLP.</p>
                <ul className="space-y-3">
                   {[
                     'Participação em Rankings Oficiais',
                     'Acesso a Seletivas Nacionais',
                     'Carteira Digital do Atleta',
                     'Descontos em Workshops e Cursos',
                     'Seguro Esportivo em Eventos FPLP'
                   ].map((item, i) => (
                     <li key={i} className="flex items-center space-x-2 text-sm">
                        <CheckCircle size={16} className="text-green-500" />
                        <span>{item}</span>
                     </li>
                   ))}
                </ul>
                <div className="pt-4">
                   <h4 className="font-bold text-sm uppercase mb-2">Valor Anual: R$ 120,00</h4>
                   <button 
                    onClick={() => startCheckout('athlete')}
                    className="w-full bg-fplp-blue text-white py-4 rounded font-oswald font-bold uppercase hover:bg-blue-800 transition-colors"
                   >
                     Iniciar Filiação Atleta
                   </button>
                </div>
             </div>
          </div>

          {/* Club Card */}
          <div className="bg-white border border-gray-100 shadow-xl rounded-2xl overflow-hidden hover:border-fplp-red transition-colors group">
             <div className="bg-fplp-red p-8 text-white">
                <Home size={48} className="mb-4" />
                <h2 className="text-3xl font-oswald font-bold uppercase">Filiação de Clube/Academia</h2>
             </div>
             <div className="p-8 space-y-6">
                <p className="text-gray-600">Para entidades, academias e associações que desejam formalizar sua atuação e inscrever seus atletas em blocos.</p>
                <ul className="space-y-3">
                   {[
                     'Selo de Qualidade FPLP',
                     'Hospedagem de Eventos Oficiais',
                     'Voto em Assembleias da Federação',
                     'Suporte Jurídico e Administrativo',
                     'Visibilidade no Mapa de Clubes do Pará'
                   ].map((item, i) => (
                     <li key={i} className="flex items-center space-x-2 text-sm">
                        <CheckCircle size={16} className="text-green-500" />
                        <span>{item}</span>
                     </li>
                   ))}
                </ul>
                <div className="pt-4">
                   <h4 className="font-bold text-sm uppercase mb-2">Valor Anual: R$ 450,00</h4>
                   <button 
                    onClick={() => startCheckout('entity')}
                    className="w-full bg-fplp-red text-white py-4 rounded font-oswald font-bold uppercase hover:bg-red-700 transition-colors"
                   >
                     Iniciar Filiação Entidade
                   </button>
                </div>
             </div>
          </div>
        </div>

        {/* Requirements */}
        <div className="mt-20">
           <h2 className="text-3xl font-oswald font-bold uppercase text-center mb-12">Documentação Necessária</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 bg-gray-50 rounded-lg">
                 <FileText className="text-fplp-blue mb-4" />
                 <h4 className="font-bold mb-2">Documentos Pessoais</h4>
                 <p className="text-xs text-gray-500">RG, CPF e Comprovante de Residência atualizado.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                 <Award className="text-fplp-blue mb-4" />
                 <h4 className="font-bold mb-2">Atestado Médico</h4>
                 <p className="text-xs text-gray-500">Atestado de aptidão física assinado por cardiologista (validade de 6 meses).</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                 <CheckCircle className="text-fplp-blue mb-4" />
                 <h4 className="font-bold mb-2">Declaração do Clube</h4>
                 <p className="text-xs text-gray-500">Documento assinado pelo professor responsável pelo clube/academia filiada.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Affiliation;
