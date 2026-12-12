import React from 'react';

const Certifications = () => {
  const cards = [
    { id: 2, img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Quality.webp", name: '100% Quality' },
    { id: 4, img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Proteine.webp", name: 'Rich Protein' },
    { id: 3, img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Energy.webp", name: 'High Energy' },
    { id: 1, img: "https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Fssai.webp", name: 'FSSAI Certified' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-2 sm:px-4 py-5">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Quality Assurances
        </h2>
        <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
          We maintain the highest standards of hygiene and quality to deliver the authentic taste of Madugula Halwa.
        </p>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-6">
        {cards.map((card) => (
          <div key={card.id} className="flex flex-col items-center bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="w-full aspect-square overflow-hidden bg-gray-50">
              <img 
                src={card.img} 
                alt={card.name} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-2 sm:p-3 md:p-4 text-center w-full bg-orange-50/50">
              <h3 className="text-[10px] sm:text-xs md:text-sm lg:text-base font-bold text-gray-800 tracking-tight">
                {card.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certifications;
