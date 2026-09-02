
import React from 'react';

interface LegalProps {
  type: 'privacy' | 'lgpd' | 'terms';
}

const Legal: React.FC<LegalProps> = ({ type }) => {
  const content = {
    privacy: {
      title: "Política de Privacidade",
      text: "A Federação Paraense de Lutas e Paradesportos (FPLP) está comprometida com a proteção da sua privacidade. Esta política descreve como coletamos, usamos e protegemos suas informações pessoais ao utilizar nosso site e serviços oficiais. Garantimos que seus dados são tratados com a máxima segurança e de acordo com as normas vigentes no Brasil."
    },
    lgpd: {
      title: "Lei Geral de Proteção de Dados (LGPD)",
      text: "Em conformidade com a Lei nº 13.709/2018 (LGPD), a FPLP implementou protocolos rigorosos para o tratamento de dados pessoais de atletas, técnicos e filiados. Você tem o direito de acessar, corrigir ou solicitar a exclusão de seus dados de nossa base a qualquer momento através de nossos canais de contato oficiais."
    },
    terms: {
      title: "Termos de Uso",
      text: "Ao acessar o portal oficial da FPLP, você concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis. O conteúdo deste site, incluindo logotipos, textos e imagens de competições, é de propriedade exclusiva da federação e sua reprodução sem autorização é estritamente proibida."
    }
  }[type];

  return (
    <div className="bg-white pb-24">
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h1 className="text-4xl md:text-5xl font-oswald font-bold uppercase mb-4">{content.title}</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">FPLP | Documentação Institucional</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16 max-w-4xl">
        <div className="prose prose-lg prose-red max-w-none space-y-8 text-gray-700 leading-relaxed">
          <p className="text-xl font-semibold text-fplp-blue">{content.text}</p>
          <h2 className="text-2xl font-oswald font-bold text-fplp-red uppercase mt-12 mb-6">1. Coleta de Informações</h2>
          <p>Coletamos informações básicas durante o processo de filiação e inscrição em competições para fins de identificação, ranking e emissão de certificados oficiais. Isso inclui nome, documento de identidade, modalidade e clube de origem.</p>
          
          <h2 className="text-2xl font-oswald font-bold text-fplp-red uppercase mt-12 mb-6">2. Uso de Dados</h2>
          <p>Os dados coletados são utilizados exclusivamente para o fomento do esporte, organização de chaves de luta, divulgação de rankings e comunicação institucional com o filiado.</p>
          
          <h2 className="text-2xl font-oswald font-bold text-fplp-red uppercase mt-12 mb-6">3. Segurança</h2>
          <p>Utilizamos sistemas de criptografia e acesso restrito para garantir que suas informações não sejam acessadas por terceiros não autorizados.</p>

          <div className="mt-16 p-8 bg-gray-50 rounded-lg border-l-4 border-fplp-blue">
            <h4 className="font-bold text-fplp-blue uppercase mb-2">Dúvidas?</h4>
            <p className="text-sm">Para questões específicas sobre seus dados, entre em contato com nossa assessoria jurídica: <strong>juridico@fplp.com.br</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Legal;
