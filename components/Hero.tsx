import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const Hero: React.FC = () => {
  const handleScrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('servicos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative pt-20 bg-gradient-to-br from-green-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-24 lg:pb-32">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-green-200 bg-green-50 text-unimed text-sm font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-unimed mr-2"></span>
              Atendimento Particular
            </div>
            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
              <span className="block">Saúde de excelência</span>
              <span className="block text-unimed">ao seu alcance</span>
            </h1>
            <p className="mt-4 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              Não tem plano de saúde? Não se preocupe. A Unimed Caruaru oferece exames, consultas e cirurgias particulares com a qualidade que você confia.
            </p>
            <div className="mt-8 sm:mt-12 sm:flex sm:justify-center lg:justify-start gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-unimed hover:bg-unimed-dark md:py-4 md:text-lg md:px-10 transition-transform transform hover:-translate-y-1 shadow-lg shadow-green-200"
              >
                Agendar Agora
                <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
              </a>
              <a
                href="#servicos"
                onClick={handleScrollToServices}
                className="mt-3 sm:mt-0 w-full sm:w-auto flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
              >
                Conhecer Serviços
              </a>
            </div>
          </div>
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md overflow-hidden group">
               {/* Placeholder for Hero Image - Medical Theme */}
               <img 
                 className="w-full h-full object-cover transform transition duration-500 group-hover:scale-105"
                 src="https://picsum.photos/id/1062/800/800"
                 alt="Médico atendendo paciente feliz"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
               <div className="absolute bottom-4 left-4 text-white">
                 <p className="font-bold text-lg">Qualidade Unimed</p>
                 <p className="text-sm opacity-90">Para você e sua família.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;