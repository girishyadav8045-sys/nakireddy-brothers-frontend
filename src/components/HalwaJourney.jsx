import React, { useEffect, useRef, useState } from 'react';
import { Wheat, Flame, Utensils, Box, Store, Droplets, Quote } from 'lucide-react';

const journeySteps = [
  {
    title: "1. Farming – Sourcing Wheat Grains",
    image: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Farming.webp",
    icon: <Wheat size={32} />, 
    content: "The journey of authentic Madugula Halwa begins in the fertile fields where high-quality wheat is carefully cultivated. Farmers dedicate months to nurturing the crop, ensuring it grows naturally without compromising its purity. The grains are harvested at the perfect time to retain their nutritional value and natural sweetness. This step forms the foundation of the halwa, as the quality of wheat directly impacts the texture and taste. Traditional farming practices are followed to maintain authenticity and sustainability. Every grain selected carries the essence of the land, making the halwa not just a sweet, but a product of heritage and dedication."
  },
  {
    title: "2. The Grind – Stone Mortar Tradition",
    image: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Cooking.webp",
    icon: <Utensils size={32} />,
    content: "Once the wheat is collected, it undergoes a traditional grinding process using stone mortars. This slow and manual method ensures that the natural oils and nutrients are preserved. Unlike modern machinery, stone grinding prevents overheating, which can affect the flavor. The process requires patience and skill, as consistency is key to achieving the right texture. This step reflects the commitment to authenticity, where age-old techniques are valued over shortcuts. The result is a fine, rich base that enhances the halwa’s signature softness and taste."
  },
  {
    title: "3. Extracting Wheat Milk", 
    image: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/puritymilk.webp",
    icon: <Droplets size={32} />,
    content: "The ground wheat is soaked and carefully processed to extract wheat milk. This is one of the most crucial steps, as it determines the smoothness of the final product. The extraction is done by hand, ensuring purity and precision. The milky liquid obtained is rich in starch and flavor, forming the core ingredient of Madugula Halwa. This handcrafted process requires experience and attention to detail, as even slight variations can affect the outcome. The dedication in this step ensures a silky and luxurious texture."
  },
  {
    title: "4. Slow Cooking on Wood Fire",
     image: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Grinding.webp",
    icon: <Flame size={32} />,
    content: "The extracted wheat milk is then cooked slowly over a traditional wood fire. This method allows the mixture to thicken gradually, enhancing its flavor and aroma. Constant stirring is required to prevent burning and to achieve the perfect consistency. The use of firewood adds a subtle smoky richness that cannot be replicated with modern cooking methods. This stage demands patience, strength, and expertise, as the halwa transforms into a glossy, rich delicacy."
  },
  {
    title: "5. Packing – Sweet Box Preparation",
    image: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/packing.webp",
    icon: <Box size={32} />,
    content: "After achieving the perfect texture, the halwa is carefully portioned and packed into boxes. This step ensures hygiene and preserves freshness. Each box is prepared with attention, reflecting the love and care that goes into the entire process. The packaging is often simple yet elegant, maintaining the traditional identity. This stage bridges the preparation and delivery, making the halwa ready to delight customers."
  },
  {
    title: "6. Store – Serving Fresh",
    image: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Store.webp",
    icon: <Store size={32} />,
    content: "Finally, the halwa reaches the store, where it is served fresh to customers. Displayed in traditional sweet shops, it attracts attention with its rich color and texture. The aroma itself tells a story of authenticity and craftsmanship. Customers experience not just a sweet, but a legacy passed down through generations. Every bite reflects the journey from farm to store, making Madugula Halwa a symbol of tradition and quality."
  }
];

const HalwaJourney = () => {
  const [visibleSteps, setVisibleSteps] = useState(new Set());
  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-index'));
          setVisibleSteps(prev => new Set([...prev, index]));
        }
      });
    }, { threshold: 0.2 });

    stepRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#f9f3e5] min-h-screen py-10 px-[5%] font-serif selection:bg-primary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 border-2 border-primary/20 rounded-full animate-pulse opacity-50"></div>
          <h2 className="text-5xl md:text-7xl font-bold text-[#3E2723] mb-6 relative z-10">The Journey of Halwa</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-[#5D4037] max-w-2xl mx-auto italic">
            "A legacy carved in stone, slow-cooked in tradition, and served with pure love."
          </p>
        </div>

        <div className="space-y-10">
          {journeySteps.map((step, index) => (
            <div
              key={index}
              data-index={index}
              ref={el => stepRefs.current[index] = el}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24 transition-all duration-1000 transform ${visibleSteps.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
            >
              {/* Left Side: Frame Image */}
              <div className="lg:w-[40%] w-full flex justify-center">
                <div className="relative group">
                  {/* Ornamental Border */}
                  <div className="absolute -inset-4 border border-primary/30 rounded-full group-hover:scale-110 transition-transform duration-700 pointer-events-none"></div>
                  <div className="absolute -inset-2 border-2 border-primary/10 rounded-full group-hover:rotate-12 transition-transform duration-1000 pointer-events-none"></div>

                  <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-[#3E2723]/5 shadow-2xl relative z-10 bg-white">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover grayscale brightness-90 contrast-125 transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Sepia Overlay */}
                    <div className="absolute inset-0 bg-[#3E2723]/10 mix-blend-sepia"></div>
                  </div>

                  {/* Floating Icon */}
                  <div className="absolute -bottom-4 -right-4 bg-[#3E2723] text-primary p-4 rounded-full shadow-lg z-20 group-hover:animate-bounce">
                    {step.icon}
                  </div>
                </div>
              </div>

              {/* Right Side: Content */}
              <div className="lg:w-[60%] w-full space-y-6">
                <div className="flex items-center gap-4 text-primary">
                  <div className="h-[2px] w-12 bg-primary"></div>
                  <span className="uppercase tracking-widest font-bold text-sm">Traditional Process</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-[#3E2723] leading-tight">
                  {step.title}
                </h3>
                <div className="relative">
                  <p className="text-lg text-[#5D4037] leading-relaxed relative z-10 first-letter:text-5xl first-letter:font-bold first-letter:mr-2 first-letter:float-left first-letter:text-primary">
                    {step.content}
                  </p>
                  {/* Watermark Pattern */}
                  <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
                    {step.icon}
                  </div>
                </div>
                <div className="pt-8 flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                  <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                  <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ending Quote */}
        <div className="mt-40 text-center border-t-2 border-[#3E2723]/5 pt-20">
          <div className="max-w-3xl mx-auto bg-white/50 p-12 rounded-[50px] shadow-soft border border-primary/10 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/parchment.png')] opacity-10 pointer-events-none"></div>
            <Quote size={48} className="mx-auto mb-6 text-primary opacity-20" />
            <p className="text-2xl md:text-3xl italic text-[#3E2723] font-medium leading-relaxed relative z-10">
              "We don't just make halwa; we preserve a 100-year-old promise of quality, handcrafted with the same wood-fire warmth that our ancestors used."
            </p>
            <p className="mt-8 font-bold text-primary tracking-widest uppercase text-sm">- NakiReddy Brother's Legacy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HalwaJourney;
