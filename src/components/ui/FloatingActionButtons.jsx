import React, { useState } from 'react';
import { Phone, X, Plus } from 'lucide-react';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { SOCIAL_LINKS } from '../../utils/allContacts';

const FloatingActionButtons = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="fixed bottom-24 md:bottom-6 right-6 z-[9999] flex flex-col items-end gap-4 pointer-events-none">
      {/* Expanded Buttons */}
      <div className={`flex flex-col gap-3 transition-all duration-300 transform ${isOpen ? 'scale-100 opacity-100 translate-y-0 pointer-events-auto' : 'scale-0 opacity-0 translate-y-10 pointer-events-none'}`}>

        {/* Instagram */}
        <a
          href={SOCIAL_LINKS.instagramLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3"
        >
          <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-lg text-sm font-medium shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
            Instagram
          </span>
          <div className="w-12 h-12 flex items-center justify-center rounded-full shadow-lg bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white hover:scale-110 transition-transform active:scale-95">
            <InstagramIcon size={24} />
          </div>
        </a>

        {/* Call */}
        <a
          href={SOCIAL_LINKS.callLink}
          className="group flex items-center gap-3"
        >
          <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-lg text-sm font-medium shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
            Call Us
          </span>
          <div className="w-12 h-12 flex items-center justify-center rounded-full shadow-lg bg-blue-600 text-white hover:scale-110 transition-transform active:scale-95">
            <Phone size={24} />
          </div>
        </a>

        {/* WhatsApp */}
        <a
          href={SOCIAL_LINKS.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3"
        >
          <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-lg text-sm font-medium shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
            WhatsApp
          </span>
          <div className="relative w-14 h-14 flex items-center justify-center">
            <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-75"></div>
            <div className="relative w-full h-full flex items-center justify-center rounded-full shadow-[0_0_20px_rgba(37,211,102,0.5)] bg-gradient-to-tr from-[#128C7E] via-[#25D366] to-[#4FEE70] text-white hover:scale-110 transition-all duration-300 active:scale-95">
              <WhatsAppIcon size={32} />
            </div>
          </div>
        </a>
      </div>

      {/* Main Toggle Button */}
      <button
        onClick={toggleMenu}
        className={`pointer-events-auto w-14 h-14 flex items-center justify-center rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${isOpen ? 'bg-gray-800 text-white rotate-90' : 'bg-primary text-white'}`}
      >
        {isOpen ? <X size={28} /> : <Plus size={28} />}
      </button>
    </div>
  );
};

export default FloatingActionButtons;
