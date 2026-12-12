import React from 'react';

// const PromoBanner = () => {
//   return (
//     <section className="py-12 px-[5%] w-full">
//       <div className="max-w-7xl mx-auto rounded-[var(--radius)] overflow-hidden shadow-medium border border-black/5 group">
//         <img
//           src="/src/assets/banners/foterbaner.png"
//           alt="Nakireddy Brothers Promo Banner"
//           className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
//         />
//       </div>
//     </section>
//   );
// };

// export default PromoBanner;



const PromoBanner = () => {
  return (
    <section className="w-full px-2 py-6 sm:px-4 md:px-6">
      <div className="w-full rounded-[var(--radius)] overflow-hidden group bg-transparent">
        <img
          src="https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/footerbanner.webp"
          alt="NakiReddy Brother's Heading Banner"
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.01]"
        />
      </div>
    </section>
  );
};

export default PromoBanner;

