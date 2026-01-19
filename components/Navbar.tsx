import React, { useState } from 'react';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_LINK } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-3">
             <img 
                src="https://www.unimed.coop.br/site/image/layout_set_logo?img_id=28258232&t=1768812055850" 
                alt="Unimed Logo" 
                className="h-8 md:h-10 w-auto" 
             />
             <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>
             <div className="flex flex-col justify-center">
                <span className="text-unimed-contrast font-bold text-sm md:text-base uppercase tracking-widest leading-none">
                  Particulares
                </span>
             </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-gray-600 hover:text-unimed font-medium transition-colors cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-unimed hover:bg-unimed-dark text-white px-5 py-2.5 rounded-full font-semibold transition-colors flex items-center gap-2 shadow-lg shadow-unimed/20"
            >
              <CalendarCheck size={18} />
              Agendar Agora
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-unimed focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-unimed hover:bg-green-50 cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center mt-4 bg-unimed text-white px-3 py-3 rounded-md font-bold"
            >
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;