import React from 'react';
import { REASONS } from '../constants';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-unimed">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Por que escolher a Unimed Caruaru?
          </h2>
          <p className="mt-4 text-xl text-green-100">
            Excelência e tradição agora acessíveis para todos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {REASONS.map((reason, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 transform hover:-translate-y-1 transition-transform">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-white text-unimed mb-4 shadow-lg">
                <reason.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{reason.title}</h3>
              <p className="text-green-50 text-sm leading-relaxed">
                {reason.description}
              </p>
              {index === 3 && (
                <p className="text-xs text-green-200 mt-2 italic">*Verifique condições com nossos consultores.</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;