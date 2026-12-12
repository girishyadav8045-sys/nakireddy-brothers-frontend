import React from 'react';

const HalwaVarieties = () => {
  // Helper to handle cracked images
  const handleImageError = (e) => {
    e.target.style.display = 'none'; // Hide cracked images
    // Alternatively, set a placeholder: e.target.src = "/src/assets/images/logo.png";
  };

  const sections = [
    {
      heading: "Sugar + Cow Ghee Madugula Halwa",
      ingredients: [
        { name: "Sugar", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Sugar.webp" },
        { name: "Cow Ghee", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/CowGhee.webp" },
        { name: "Wheat Extract Milk", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/wheatextractmilt.webp" },
        { name: "Cashew Nuts", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/cashew Nuts.webp" },
        { name: "Almonds", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Almonds.webp" },
      ],
      badge: "Classic Traditional Taste",
      image: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/hero1.webp",
      description: `Savor the timeless masterpiece of Madugula. Handcrafted with pure cow ghee and slow-cooked over wood fire, our classic halwa delivers a velvet-soft texture and an authentic smoky aroma. It’s a century-old legacy of traditional sweetness, refined for the modern connoisseur. Pure, nostalgic, and unforgettable.`
    },
    {
      heading: "Organic Bellam (Jaggery) + Cow Ghee Madugula Halwa",
      ingredients: [
        { name: "Organic Bellam", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/OrganicBellam.webp" },
        { name: "Cow Ghee", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/CowGhee.webp" },
        { name: "Cashew Nuts", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/cashew Nuts.webp" },
        { name: "Almonds", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Almonds.webp" },
        { name: "Pistachios", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Pistachios.webp" },
        { name: "Wheat Extract Milk", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/wheatextractmilt.webp" },
      ],
      badge: "Healthy Traditional Choice",
      image: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/hero4.webp",
      description: `Elevate your indulgence with the rustic richness of organic jaggery. This wholesome delicacy blends deep, earthy sweetness with the golden purity of desi ghee. Packed with minerals and traditional goodness, it’s a soul-satisfying tribute to village-style craftsmanship. Healthy heritage in every melting bite.`
    },
    {
      heading: "Honey + Organic Bellam + Multi Nuts Premium Halwa",
      ingredients: [
        { name: "Natural Honey", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/NaturalHoney.webp" },
        { name: "Organic Bellam", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/OrganicBellam.webp" },
        { name: "Cashew Nuts", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/cashew Nuts.webp" },
        { name: "Almonds", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Almonds.webp" }, 
        { name: "Pistachios", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Pistachios.webp" }, 
        { name: "Sunflower Seeds", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/SunflowerSeeds.webp" },
        { name: "Pumpkin Seeds", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/PumpkinSeeds.webp" },
        { name: "Dry Kiwi", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/DryKiwi.webp" },
        { name: "Dried Fig", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/DriedFig.webp" },
        { name: "Black Raisins", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/BlackRaisins.webp" },
        { name: "Walnuts", img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Walnuts.webp" },
      ],
      badge: "Signature Royal Special",
      image: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Nuts.webp",
      description: `The crown jewel of our collection. A lavish fusion of wild honey, organic jaggery, and an extraordinary tapestry of premium multi-nuts and exotic seeds. This nutrient-dense, royal delicacy offers a sophisticated complexity and unparalleled opulence. Experience the ultimate expression of handcrafted luxury.`
    }
  ];

  return (
    <section className="py-20 bg-[#FFFDF8] relative overflow-hidden font-outfit">
      {/* Decorative Background elements */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-30"></div>

      <div className="max-w-7xl mx-auto px-[5%]">
        {/* Main Title Section */}
        <div className="text-center mb-20 animate-fade-up">
          <div className="inline-block mb-4">
            <div className="h-[1px] w-12 bg-[#D4AF37] inline-block align-middle"></div>
            <span className="mx-4 text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-sm">Royal Collection</span>
            <div className="h-[1px] w-12 bg-[#D4AF37] inline-block align-middle"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-[#3E2723] mb-6 leading-tight">
            Our Special Halwa <span className="text-[#D4AF37]">Varieties & Ingredients</span>
          </h2>
          <p className="text-lg text-[#5D4037]/80 max-w-3xl mx-auto leading-relaxed">
            Experience the richness of authentic Madugula halwa crafted with premium ingredients and traditional preparation.
          </p>
        </div>

        {sections.map((section, idx) => (
          <div key={idx} className="mb-32 last:mb-0">
            {/* Step 1: Heading */}
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold text-[#3E2723] relative inline-block">
                {section.heading}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#D4AF37] rounded-full opacity-50"></div>
              </h3>
            </div>

            {/* Step 2: Ingredient Slider */}
            <div className="mb-16 relative overflow-hidden py-8 group">
              <div className="flex gap-4 md:gap-12 animate-scroll hover:pause whitespace-nowrap">
                {[...section.ingredients, ...section.ingredients].map((ing, i) => (
                  <div key={i} className="inline-flex flex-col items-center gap-2 md:gap-4 min-w-[80px] md:min-w-[120px]">
                    <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border-2 border-[#D4AF37]/30 p-1 bg-white shadow-soft group-hover:border-[#D4AF37] transition-all duration-500 overflow-hidden flex items-center justify-center">
                      <img
                        src={ing.img}
                        alt={ing.name}
                        className="w-full h-full object-cover rounded-full"
                        onError={handleImageError}
                      />
                    </div>
                    <span className="text-xs md:text-sm font-semibold text-[#5D4037] whitespace-normal text-center leading-tight">{ing.name}</span>
                  </div>
                ))}
              </div>
              <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#FFFDF8] to-transparent z-10"></div>
              <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#FFFDF8] to-transparent z-10"></div>
            </div>

            {/* Step 3: 2-Column Layout */}
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <div className="w-full lg:w-1/2">
                <div className="relative group">
                  <div className="absolute -inset-4 border-2 border-[#D4AF37]/20 rounded-theme transition-all duration-500 group-hover:scale-105 group-hover:border-[#D4AF37]/40"></div>
                  <div className="relative rounded-theme overflow-hidden shadow-medium bg-white">
                    <img
                      src={section.image}
                      alt={section.heading}
                      className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={handleImageError}
                    />
                    <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-[#D4AF37] rounded-tl-theme z-20"></div>
                    <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-[#D4AF37] rounded-br-theme z-20"></div>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2">
                <div className="bg-white/40 backdrop-blur-md p-8 md:p-12 rounded-theme border border-[#D4AF37]/20 shadow-soft relative overflow-hidden group hover:shadow-medium transition-all duration-500">
                  <div className="absolute top-0 right-0">
                    <div className="bg-[#D4AF37] text-white py-1 px-10 text-[10px] font-bold uppercase tracking-[0.2em] rotate-45 translate-x-8 translate-y-4 shadow-sm">
                      {section.badge}
                    </div>
                  </div>

                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center mb-6">
                      <svg className="w-6 h-6 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                      </svg>
                    </div>
                    <p className="text-lg text-[#5D4037] leading-relaxed text-justify first-letter:text-4xl first-letter:font-bold first-letter:text-[#D4AF37] first-letter:mr-2">
                      {section.description}
                    </p>

                    <div className="mt-8 pt-8 border-t border-[#D4AF37]/10 flex items-center gap-4">
                      <div className="w-8 h-[1px] bg-[#D4AF37]/30"></div>
                      <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest">Handcrafted Perfection</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {idx < sections.length - 1 && (
              <div className="mt-32 flex justify-center items-center gap-4 opacity-30">
                <div className="h-[1px] w-full max-w-[200px] bg-gradient-to-r from-transparent to-[#D4AF37]"></div>
                <div className="w-2 h-2 rounded-full bg-[#D4AF37]"></div>
                <div className="h-[1px] w-full max-w-[200px] bg-gradient-to-l from-transparent to-[#D4AF37]"></div>
              </div>
            )}
          </div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .pause:hover {
          animation-play-state: paused;
        }
      `}} />
    </section>
  );
};

export default HalwaVarieties;
