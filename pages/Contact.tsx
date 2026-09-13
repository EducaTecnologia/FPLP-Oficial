
import React, { useState } from 'react';
import { useAdminData } from '../context/AdminDataContext';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const { contactSettings, addContactMessage } = useAdminData();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Dúvidas Gerais',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    addContactMessage({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || '(91) -',
      subject: formData.subject,
      message: formData.message,
      date: new Date().toLocaleDateString('pt-BR'),
      status: 'unread'
    });

    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Dúvidas Gerais',
      message: ''
    });
  };

  return (
    <div className="pb-20">
      <div className="bg-gray-50 py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-16 text-center">
          <h1 className="text-4xl md:text-5xl font-oswald font-bold uppercase text-fplp-blue mb-4">Contato</h1>
          <p className="text-gray-500 max-w-xl mx-auto">Estamos aqui para ouvir você. Tire suas dúvidas sobre filiação, eventos ou parcerias.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Contact Info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-oswald font-bold uppercase mb-6 flex items-center">
                 <MessageSquare className="mr-3 text-fplp-red" /> Fale Conosco
              </h2>
              <p className="text-gray-600 mb-8">{contactSettings.workingHours || contactSettings.openingHours || 'Segunda a Sexta: 08h às 18h'}</p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-fplp-blue text-white p-3 rounded-full shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Telefones</h4>
                    <p className="text-sm text-gray-600">{contactSettings.phone1 || contactSettings.phone || '(91) 3244-8900'} / {contactSettings.phone2 || contactSettings.whatsapp || '(91) 98123-4567'}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-fplp-blue text-white p-3 rounded-full shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">E-mail</h4>
                    <p className="text-sm text-gray-600">{contactSettings.emailContact || contactSettings.email || 'contato@fplp.com.br'}</p>
                    <p className="text-sm text-gray-600">{contactSettings.emailAffiliation || contactSettings.affiliationEmail || 'filiacao@fplp.com.br'}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-fplp-blue text-white p-3 rounded-full shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Sede Administrativa</h4>
                    <p className="text-sm text-gray-600">{contactSettings.addressStreet || contactSettings.address || 'Av. Visconde de Souza Franco, 776'}</p>
                    <p className="text-sm text-gray-600">{contactSettings.addressCityStateZip || contactSettings.cityState || 'Reduto • Belém / PA • CEP 66053-000'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-fplp-red text-white p-6 rounded-xl shadow-lg">
               <h4 className="font-oswald font-bold uppercase mb-3 text-lg">Ouvidoria & Ética</h4>
               <p className="text-sm opacity-90 mb-4">Canal direto e seguro para denúncias, reclamações ou sugestões oficiais.</p>
               <a 
                 href={`mailto:${contactSettings.ombudsmanEmail || 'ouvidoria@fplp.com.br'}`} 
                 className="inline-block bg-white text-fplp-red px-5 py-2.5 rounded-lg font-bold text-xs uppercase hover:bg-gray-100 transition-colors"
               >
                 {contactSettings.ombudsmanEmail || 'ouvidoria@fplp.com.br'}
               </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white border border-gray-100 shadow-xl rounded-xl p-8 md:p-12">
            <h2 className="text-3xl font-oswald font-bold uppercase mb-8 text-gray-900">Envie uma Mensagem</h2>
            
            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center space-y-4">
                <CheckCircle2 size={48} className="text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold text-emerald-900">Mensagem Enviada com Sucesso!</h3>
                <p className="text-sm text-emerald-700 max-w-md mx-auto">
                  Sua mensagem foi registrada em nossa central administrativa e encaminhada ao setor responsável. Responderemos o mais breve possível.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-emerald-600 text-white rounded-lg text-xs font-bold uppercase hover:bg-emerald-700 transition-colors"
                >
                  Enviar Outra Mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-gray-500">Nome Completo *</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-fplp-blue" 
                        placeholder="Ex: João da Silva" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-gray-500">E-mail *</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-fplp-blue" 
                        placeholder="seu@email.com" 
                      />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-gray-500">Telefone / WhatsApp</label>
                      <input 
                        type="text" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-fplp-blue" 
                        placeholder="(91) 98123-4567" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-gray-500">Assunto</label>
                      <select 
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-fplp-blue"
                      >
                        <option>Dúvidas Gerais</option>
                        <option>Filiação</option>
                        <option>Competições</option>
                        <option>Paradesporto</option>
                        <option>Ouvidoria</option>
                        <option>Outros</option>
                      </select>
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500">Mensagem *</label>
                    <textarea 
                      rows={6} 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-fplp-blue" 
                      placeholder="Como podemos ajudar?"
                    ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full md:w-auto bg-fplp-blue text-white px-10 py-4 rounded-lg font-oswald font-bold uppercase hover:bg-fplp-blue-600 transition-colors flex items-center justify-center shadow-md cursor-pointer"
                >
                  Enviar Mensagem <Send size={18} className="ml-2" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 mt-8 pb-10">
         <div className="h-[450px] bg-gray-200 rounded-xl overflow-hidden shadow-2xl relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.5283401564344!2d-48.4770044!3d-1.4568858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x92a48ea51e247b99%3A0x633534a7429188d!2sAv.%20Gov.%20Magalh%C3%A3es%20Barata%2C%201234%20-%20Nazar%C3%A9%2C%20Bel%C3%A9m%20-%20PA%2C%2066063-240!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
         </div>
      </div>
    </div>
  );
};

export default Contact;
