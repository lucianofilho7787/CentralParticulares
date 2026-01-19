import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex items-center gap-3 mb-8 md:mb-0">
             <img 
                src="https://www.unimed.coop.br/site/image/layout_set_logo?img_id=28258232&t=1768812055850" 
                alt="Unimed Logo" 
                className="h-10 w-auto brightness-0 invert" 
             />
             <div className="h-10 w-px bg-gray-700"></div>
             <div className="flex flex-col justify-center">
                <span className="text-white font-bold text-xl leading-none tracking-tight">Caruaru</span>
                <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Particulares</span>
             </div>
          </div>
          <div className="flex flex-col md:items-end">
            <h3 className="text-lg font-semibold mb-2">Agende seu atendimento</h3>
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-unimed-light hover:text-white transition-colors text-xl font-bold"
            >
              (81) 8211-0053
            </a>
            <p className="text-gray-500 text-sm mt-1">Atendimento via WhatsApp</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8 text-center md:text-left text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Unimed Caruaru. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;