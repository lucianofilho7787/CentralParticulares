import React from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Units from './components/Units';
import Videos from './components/Videos';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { WHATSAPP_LINK } from './constants';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Units />
        <WhyChooseUs />
        <Videos />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />

      {/* Floating WhatsApp Button (Persistent CTA) */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20bd5a] transition-all duration-300 hover:scale-110 z-40 flex items-center justify-center"
        aria-label="Agendar pelo WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
        <span className="absolute right-full mr-3 bg-white text-gray-800 px-3 py-1 rounded shadow-md text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
          Agende Agora
        </span>
      </a>
    </div>
  );
}

export default App;