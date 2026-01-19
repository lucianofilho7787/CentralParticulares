import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { UNITS } from '../constants';

const Units: React.FC = () => {
  return (
    <section id="unidades" className="py-20 bg-gray-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-unimed font-semibold tracking-wide uppercase">Localização</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Conheça Nossas Unidades
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {UNITS.map((unit) => (
            <div key={unit.id} className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 w-full relative">
                <img 
                  className="h-full w-full object-cover" 
                  src={unit.image} 
                  alt={unit.name} 
                />
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{unit.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {unit.services.map((s, i) => (
                      <span key={i} className="inline-block px-2 py-1 text-xs font-semibold tracking-wide text-green-800 bg-green-100 rounded-md">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6">
                  <a
                    href={unit.addressUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-unimed"
                  >
                    <MapPin className="mr-2 h-4 w-4 text-unimed" />
                    Como Chegar
                    <ExternalLink className="ml-1 h-3 w-3 text-gray-400" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Units;