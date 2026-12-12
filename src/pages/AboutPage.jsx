import React from 'react';
import { Helmet } from 'react-helmet-async';
import Founder from '../components/Founder';
import HalwaJourney from '../components/HalwaJourney';
import HalwaVarieties from '../components/HalwaVarieties';
import Certifications from '../components/Certifications';
import { CheckCircle2 } from 'lucide-react';
import { ThemeButton } from '../components/ui/ThemeComponents';
import { SOCIAL_LINKS } from '../utils/allContacts';

const AboutPage = () => {
  return (
    <div className="min-h-[calc(100vh-200px)] flex flex-col">
      <Helmet>
        <title>About Us | Sri Manikanta's Original Madugula Halwa - Our Story</title>
        <meta name="description" content="Learn about Sri Manikanta's Original Madugula Halwa. Our journey of crafting authentic Andhra halwa with pure cow ghee, traditional recipes, and premium dry fruits." />
        <link rel="canonical" href="https://madugulahalwa.in/about" />
      </Helmet>
      <Founder />
      <Certifications />
      <HalwaJourney />
      <HalwaVarieties />
      
      {/* SECTION: BULK & EVENTS */}
      <section className="py-16 px-[5%] relative overflow-hidden bg-white/30">
        <div className="max-w-7xl mx-auto mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E2723] mb-4">Bulk Orders & Events</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Bulk Orders */}
          <div className="bg-[#3E2723] text-white p-12 rounded-theme relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
            <h2 className="text-3xl font-bold mb-6">Bulk Orders for Businesses</h2>
            <p className="text-white/80 mb-8 leading-relaxed">
              We accept premium bulk halwa orders for sweet shops, corporate gifting, retail distributors, festivals, seasonal sales, and resellers.
            </p>
            <ul className="grid grid-cols-2 gap-4 mb-10">
              {['Corporate Gifting', 'Retailers', 'Festivals', 'Resellers'].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 size={16} className="text-[#D4AF37]" /> {item}
                </li>
              ))}
            </ul>
            <p className="text-xs italic text-white/60 mb-8">* Custom packaging and quantity options available.</p>
            <a href={SOCIAL_LINKS.whatsappLink} target="_blank" rel="noopener noreferrer">
              <ThemeButton className="w-full sm:w-auto bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-white border-none">
                Request Bulk Pricing
              </ThemeButton>
            </a>
          </div>

          {/* Events */}
          <div className="p-12 border-2 border-[#D4AF37]/20 rounded-theme bg-white">
            <h2 className="text-3xl font-bold text-[#3E2723] mb-6">Make Your Celebrations Sweeter</h2>
            <p className="text-[#5D4037]/80 mb-8">
              We provide special halwa orders for every memorable occasion, freshly prepared and delivered in premium packaging.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              {['Weddings', 'Engagements', 'Housewarming', 'Birthdays', 'Religious', 'Corporate', 'Festivals'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-background border border-[#D4AF37]/10 rounded-full text-xs font-semibold text-[#5D4037]">
                  {tag}
                </span>
              ))}
            </div>
            <a href={SOCIAL_LINKS.callLink}>
              <ThemeButton variant="secondary" className="w-full sm:w-auto border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white">
                Book For Events
              </ThemeButton>
            </a>
          </div>
          
        </div>
      </section>

      <div className="w-full mt-auto">
        <img src="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/All.webp" alt="Sri Manikanta's complete Madugula Halwa product collection - Sugar, Bellam, Honey varieties" loading="lazy" className="w-full h-auto object-cover" />
      </div>
    </div>
  );
};

export default AboutPage;
