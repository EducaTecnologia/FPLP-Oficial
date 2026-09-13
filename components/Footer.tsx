
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Linkedin, Mail, Phone, MapPin, MessageCircle, Globe } from 'lucide-react';
import { LOGO_URL } from '../constants';
import { useAdminData } from '../context/AdminDataContext';

const Footer: React.FC = () => {
  const { socialLinks, platformSettings } = useAdminData();

  const getSocialIcon = (platform: string, size = 16) => {
    switch (platform) {
      case 'instagram': return <Instagram size={size} />;
      case 'facebook': return <Facebook size={size} fill="currentColor" />;
      case 'youtube': return <Youtube size={size} />;
      case 'whatsapp': return <MessageCircle size={size} />;
      case 'twitter': return <Twitter size={size} fill="currentColor" />;
      case 'tiktok': return <span className="font-black text-[9px] tracking-tight">TIK</span>;
      case 'linkedin': return <Linkedin size={size} fill="currentColor" />;
      default: return <Globe size={size} />;
    }
  };

  const footerSocials = socialLinks.filter(s => s.isActive && s.showInFooter);

  return (
    <footer className="bg-[#141417] text-white pt-16 md:pt-20 pb-12 border-t-2 border-white/10 relative">
      {/* Floating WhatsApp Button on Portal if enabled in Settings */}
      {platformSettings.enableFloatingWhatsApp && (
        <a
          href={`https://wa.me/${platformSettings.floatingWhatsAppNumber}?text=${encodeURIComponent(platformSettings.floatingWhatsAppDefaultMessage)}`}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group"
          title="Fale Conosco pelo WhatsApp Oficial"
        >
          <MessageCircle size={24} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-xs font-bold pl-0 group-hover:pl-1">
            WhatsApp FPLP
          </span>
        </a>
      )}

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 mb-14">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3.5">
              <img 
                src={LOGO_URL} 
                alt="FPLP Logo" 
                referrerPolicy="no-referrer"
                className="h-20 md:h-24 w-auto object-contain drop-shadow-md" 
              />
              <div className="h-12 w-1 bg-fplp-red"></div>
              <span className="text-2xl font-oswald font-black tracking-tight uppercase leading-none">
                FPLP<br/><span className="text-fplp-red">PARÁ</span>
              </span>
            </div>
            <p className="text-gray-400 text-xs font-semibold leading-relaxed uppercase tracking-wider max-w-sm">
              {platformSettings.legalName || 'Federação Paraense de Lutas e Paradesportos'}. Unindo força, disciplina e inclusão através do esporte no Estado do Pará.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {footerSocials.map(s => (
                <a 
                  key={s.id} 
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  title={`${s.label} (${s.handle})`}
                  className="bg-white/5 p-2.5 rounded-full hover:bg-fplp-red hover:text-white text-gray-400 transition-all shadow-sm flex items-center justify-center"
                >
                  {getSocialIcon(s.platform, 16)}
                </a>
              ))}
            </div>
          </div>

          {/* Institutional and Support SIDE-BY-SIDE Columns (Optimized for Mobile & Desktop) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 sm:gap-8">
            {/* Institutional */}
            <div>
              <h4 className="text-[11px] font-black uppercase tracking-[0.25em] mb-6 text-fplp-red flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-fplp-red mr-2"></span>
                INSTITUCIONAL
              </h4>
              <ul className="space-y-3.5 text-[10px] font-bold uppercase tracking-wider">
                <li><Link to="/federacao" className="text-gray-400 hover:text-white transition-colors block py-0.5">Quem Somos</Link></li>
                <li><Link to="/modalidades" className="text-gray-400 hover:text-white transition-colors block py-0.5">Modalidades</Link></li>
                <li><Link to="/competicoes" className="text-gray-400 hover:text-white transition-colors block py-0.5">Calendário Oficial</Link></li>
                <li><Link to="/noticias" className="text-gray-400 hover:text-white transition-colors block py-0.5">Central de Notícias</Link></li>
                <li><Link to="/galeria" className="text-gray-400 hover:text-white transition-colors block py-0.5">Mídia e Galeria</Link></li>
                <li><Link to="/admin/login" className="text-gray-400 hover:text-fplp-red transition-colors block py-0.5 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-fplp-red/70"></span>Área Administrativa</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-[11px] font-black uppercase tracking-[0.25em] mb-6 text-fplp-blue flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-fplp-blue mr-2"></span>
                SUPORTE
              </h4>
              <ul className="space-y-3.5 text-[10px] font-bold uppercase tracking-wider">
                <li><Link to="/privacidade" className="text-gray-400 hover:text-white transition-colors block py-0.5">Privacidade</Link></li>
                <li><Link to="/lgpd" className="text-gray-400 hover:text-white transition-colors block py-0.5">LGPD</Link></li>
                <li><Link to="/termos" className="text-gray-400 hover:text-white transition-colors block py-0.5">Termos de Uso</Link></li>
                <li><Link to="/contato" className="text-gray-400 hover:text-white transition-colors block py-0.5">Contato Oficial</Link></li>
                <li><Link to="/contato" className="text-gray-400 hover:text-white transition-colors block py-0.5">Ouvidoria</Link></li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-black uppercase tracking-[0.25em] mb-6 text-white flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40 mr-2"></span>
              CONTATO
            </h4>
            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-wider">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin size={16} className="text-fplp-red shrink-0 mt-0.5" />
                <span>{platformSettings.headquartersAddress}</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone size={16} className="text-fplp-red shrink-0" />
                <span>{platformSettings.officialPhone} / {platformSettings.officialWhatsapp}</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail size={16} className="text-fplp-red shrink-0" />
                <span>{platformSettings.officialEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[9.5px] font-bold uppercase tracking-[0.15em] text-gray-500 space-y-4 md:space-y-0">
          <p>© {platformSettings.currentSeasonYear} {platformSettings.legalName}. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center gap-6">
             <span className="text-white/30 hidden sm:inline">Excelência Esportiva no Pará • CNPJ {platformSettings.cnpj}</span>
             <Link to="/termos" className="hover:text-white transition-colors">Termos de Serviço</Link>
             <Link to="/privacidade" className="hover:text-white transition-colors">Política de Privacidade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
