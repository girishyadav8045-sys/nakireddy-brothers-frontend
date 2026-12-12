import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Wheat, Flame, History } from 'lucide-react';
import { ThemeButton } from './ui/ThemeComponents';

const JourneyTeaser = () => {
  return (
    <section className="py-7 px-[5%] bg-[#FFFDF8] relative overflow-hidden transition-colors duration-300">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/parchment.png')] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">

        {/* Image Grid Teaser */}
        <div className="lg:w-1/2 grid grid-cols-2 gap-6 px-4">
          <div className="space-y-6 pt-12">
            <div className="aspect-square w-full rounded-full overflow-hidden shadow-lg border-4 border-[#D4AF37]/15 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              <img src="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Farming.webp" alt="Farming" className="w-full h-full object-cover grayscale sepia-[.3]" />
            </div>
            <div className="aspect-square w-full rounded-full overflow-hidden shadow-lg border-4 border-[#D4AF37]/15 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img src="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Cooking.webp" alt="Cooking" className="w-full h-full object-cover grayscale sepia-[.3]" />
            </div>
          </div>
          <div className="space-y-6">
            <div className="aspect-square w-full rounded-full overflow-hidden shadow-lg border-4 border-[#D4AF37]/15 transform rotate-6 hover:rotate-0 transition-transform duration-500">
              <img src="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Grinding.webp" alt="Grinding" className="w-full h-full object-cover grayscale sepia-[.3]" />
            </div>
            <div className="aspect-square w-full rounded-full overflow-hidden shadow-lg border-4 border-[#D4AF37]/15 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              <img src="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Store.webp" alt="Store" className="w-full h-full object-cover grayscale sepia-[.3]" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:w-1/2 space-y-8">
          <div className="flex items-center gap-3 text-primary">
            <History size={24} />
            <span className="uppercase tracking-[0.2em] font-bold text-sm">Our Heritage</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-[#3E2723] leading-tight">
            The 100-Year Legacy: How Our Halwa is Crafted
          </h2>

          <p className="text-lg text-[#5D4037] leading-relaxed line-clamp-2 overflow-hidden">
            Every bite of our Madugula Halwa tells a story that begins in the fertile wheat fields and ends in our traditional stone mortars. We preserve age-old techniques—slow-cooking over wood fire and hand-extracting pure wheat milk—to bring you a taste that modern machinery simply cannot replicate.
          </p>

          <div className="grid grid-cols-2 gap-6 pb-4">
            <div className="flex items-start gap-3">
              <div className="bg-primary/10 p-2 rounded-lg text-primary">
                <Wheat size={20} />
              </div>
              <div>
                <h4 className="font-bold text-[#3E2723]">Pure Sourcing</h4>
                <p className="text-sm text-[#5D4037]/70">Organic Wheat Grains</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-primary/10 p-2 rounded-lg text-primary">
                <Flame size={20} />
              </div>
              <div>
                <h4 className="font-bold text-[#3E2723]">Wood Fire</h4>
                <p className="text-sm text-[#5D4037]/70">Authentic Slow Cooking</p>
              </div>
            </div>
          </div>

          <Link to="/about" className="inline-block">
            <ThemeButton variant="primary" className="group">
              Discover the Full Journey
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </ThemeButton>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default JourneyTeaser;
