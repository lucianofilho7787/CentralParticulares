import React, { useState } from 'react';
import { Check, ArrowRight, X } from 'lucide-react';
import { SERVICES, WHATSAPP_LINK } from '../constants';
import { ServiceItem } from '../types';

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const openModal = (service: ServiceItem) => {
    setSelectedService(service);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedService(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="servicos" className="py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-unimed font-semibold tracking-wide uppercase">Nossos Serviços</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            O que você precisa hoje?
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Atendimento particular completo, desde exames de rotina até procedimentos complexos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id}
              className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-unimed rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col items-start"
              onClick={() => openModal(service)}
            >
              <div className="rounded-lg inline-flex p-3 bg-green-50 text-unimed ring-4 ring-white group-hover:bg-unimed group-hover:text-white transition-colors">
                <service.icon className="h-8 w-8" aria-hidden="true" />
              </div>
              <div className="mt-6 flex-1">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-unimed transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  {service.shortDescription}
                </p>
              </div>
              <span className="mt-4 pointer-events-none text-unimed font-semibold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                Saiba mais <ArrowRight className="ml-1 h-4 w-4" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            {/* Background overlay */}
            <div 
              className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" 
              aria-hidden="true"
              onClick={closeModal}
            ></div>

            {/* Modal Panel */}
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="relative inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
              <div className="absolute top-0 right-0 pt-4 pr-4 z-10">
                <button
                  type="button"
                  className="bg-white rounded-full p-1 text-gray-400 hover:text-gray-500 focus:outline-none"
                  onClick={closeModal}
                >
                  <span className="sr-only">Close</span>
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              
              <div className="h-48 w-full relative">
                <img 
                    src={selectedService.image} 
                    alt={selectedService.title} 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-6 text-white">
                    <h3 className="text-2xl font-bold">{selectedService.title}</h3>
                </div>
              </div>

              <div className="px-6 py-6">
                <p className="text-gray-600 mb-6">{selectedService.shortDescription}</p>
                
                <h4 className="font-semibold text-gray-900 mb-3">Principais Procedimentos:</h4>
                <ul className="space-y-3 mb-8">
                  {selectedService.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-unimed mr-2 shrink-0" />
                      <span className="text-sm text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`${WHATSAPP_LINK}&text=Gostaria%20de%20agendar%20${encodeURIComponent(selectedService.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-unimed hover:bg-unimed-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-unimed"
                >
                  Agendar {selectedService.title}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;