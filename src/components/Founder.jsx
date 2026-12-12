import React from 'react';
import { ThemeButton } from './ui/ThemeComponents';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './ui/SocialIcons';
import { useNavigate } from 'react-router-dom';
import { SOCIAL_LINKS } from '../utils/allContacts';

const Founder = ({ isTruncated = false }) => {
  const navigate = useNavigate();

  return (
    <section id="about" className="py-1 px-[5%] bg-background transition-colors duration-300">
      <div className="text-center mb-7">
        <h2 className="text-text-primary text-4xl md:text-5xl font-bold mb-2">Meet The Founder</h2>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          The tradition and passion behind every Madugula Halwa recipe.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row bg-card rounded-[var(--radius)] overflow-hidden shadow-medium border border-primary/10 transition-all duration-400 hover:-translate-y-1 hover:shadow-strong group">

        {/* Left Image */}
        <div className="lg:w-2/5 relative overflow-hidden h-[400px] lg:h-auto min-h-[500px]">
          <img
            src="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Foundertwo.png"
            alt="Founder Portrait" 
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Right Content */}
        <div className="flex-1 p-8 lg:p-16 flex flex-col">

          <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">NakiReddy Brothers</h3>
              <p className="text-lg text-primary font-medium">Founder & Master Halwa Creator</p>
            </div>
            <div className="flex gap-4">
              <a href={SOCIAL_LINKS.instagramLink} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary transition-colors duration-300" aria-label="Instagram"><InstagramIcon size={20} /></a>
              <a href={SOCIAL_LINKS.facebookLink} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary transition-colors duration-300" aria-label="Facebook"><FacebookIcon size={20} /></a>
              <a href={SOCIAL_LINKS.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary transition-colors duration-300" aria-label="WhatsApp"><WhatsAppIcon size={20} /></a>
            </div>
          </div>

          <div className="w-16 h-1 bg-primary mb-8"></div>

          <p className={`text-lg text-text-primary leading-relaxed mb-12 ${isTruncated ? 'line-clamp-2 overflow-hidden' : ''}`}>
            {isTruncated ? (
              "Preserving the authentic Madugula halwa tradition through handcrafted recipes made with premium ingredients and passion. Preserving traditional taste and uncompromising quality."
            ) : (
              "For over a decade, we have been preserving the authentic Madugula halwa tradition through handcrafted recipes made with premium ingredients and pure passion. Preserving traditional taste and uncompromising quality is our life's mission. Our unique preparation process involves selecting the finest wheat milk extract, pure hand-churned ghee, and organic jaggery, boiled to perfection on traditional wood fires. Every single package of Nakireddy Brothers Halwa contains a rich legacy of generations of master craftsmanship and sweet memory."
            )}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-wider text-text-secondary">Experience Since</span>
              <span className="text-xl font-semibold text-text-primary">2005</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-wider text-text-secondary">Orders Crafted</span>
              <span className="text-xl font-semibold text-text-primary">1,00,000+</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-wider text-text-secondary">Speciality</span>
              <span className="text-xl font-semibold text-text-primary">Traditional Halwa</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-wider text-text-secondary">Location</span>
              <span className="text-xl font-semibold text-text-primary">Madugula</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-wider text-text-secondary">Signature</span>
              <span className="text-xl font-semibold text-text-primary">Pure Ghee Halwas</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-wider text-text-secondary">Quality</span>
              <span className="text-xl font-semibold text-text-primary">100% Authentic</span>
            </div>
          </div>

          {isTruncated && (
            <div className="mt-auto flex justify-end">
              <ThemeButton variant="secondary" onClick={() => navigate('/about')}>
                View Full Story →
              </ThemeButton>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Founder;
