
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { LOGO_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#141417] text-white pt-16 md:pt-20 pb-12 border-t-2 border-white/10">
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
              Federação Paraense de Lutas e Paradesportos. Unindo força, disciplina e inclusão através do esporte no Estado do Pará.
            </p>
            <div className="flex space-x-3 pt-1">
              <a href="#" className="bg-white/5 p-2.5 rounded-full hover:bg-fplp-red hover:text-white text-gray-400 transition-all shadow-sm" aria-label="Instagram"><Instagram size={17} /></a>
              <a href="#" className="bg-white/5 p-2.5 rounded-full hover:bg-fplp-red hover:text-white text-gray-400 transition-all shadow-sm" aria-label="Facebook"><Facebook size={17} fill="currentColor" /></a>
              <a href="#" className="bg-white/5 p-2.5 rounded-full hover:bg-fplp-red hover:text-white text-gray-400 transition-all shadow-sm" aria-label="Twitter"><Twitter size={17} fill="currentColor" /></a>
              <a href="#" className="bg-white/5 p-2.5 rounded-full hover:bg-fplp-red hover:text-white text-gray-400 transition-all shadow-sm" aria-label="YouTube"><Youtube size={17} /></a>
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
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors block py-0.5">Ouvidoria</a></li>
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
                <span>Av. Magalhães Barata, 1234 - Nazaré, Belém - PA</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone size={16} className="text-fplp-red shrink-0" />
                <span>(91) 3222-1234</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail size={16} className="text-fplp-red shrink-0" />
                <span>contato@fplp.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[9.5px] font-bold uppercase tracking-[0.15em] text-gray-500 space-y-4 md:space-y-0">
          <p>© 2026 Federação Paraense de Lutas e Paradesportos. Todos os direitos reservados.</p>
          <div className="flex flex-wrap items-center gap-6">
             <span className="text-white/30 hidden sm:inline">Excelência Esportiva no Pará</span>
             <Link to="/termos" className="hover:text-white transition-colors">Termos de Serviço</Link>
             <Link to="/privacidade" className="hover:text-white transition-colors">Política de Privacidade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
