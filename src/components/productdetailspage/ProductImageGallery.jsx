import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ProductImageGallery = ({ images, name }) => {
  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  if (!images || images.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-xl shadow-soft group h-[260px] sm:h-[350px] md:h-[450px] lg:h-[550px] w-full">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImgIdx}
            src={images[currentImgIdx]}
            alt={name}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {images.length > 1 && (
          <>
            <button 
              onClick={() => setCurrentImgIdx(prev => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 text-primary shadow-md opacity-50 hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setCurrentImgIdx(prev => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 text-primary shadow-md opacity-50 hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dot Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImgIdx(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${currentImgIdx === idx ? 'bg-primary w-4' : 'bg-primary/30'}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductImageGallery;
