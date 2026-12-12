import React, { useState, useEffect } from 'react';
import { ThemeButton } from './ui/ThemeComponents';
import { Link } from 'react-router-dom';

const Hero = () => {
  const images = [
    { src: 'https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/hero1.webp', alt: 'Madugula Halwa close-up' },
    { src: 'https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/hero3.webp', alt: 'Dry fruit halwa' },
    { src: 'https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/hero4.webp', alt: 'Honey Halwa presentation' },
    { src: 'https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/hero5.webp', alt: 'Halwa ' },
    { src: 'https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/Packingbox.webp', alt: 'Halwa gift box packaging' },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="home" className="flex flex-col lg:flex-row min-h-[calc(100vh-100px)] py-8 px-[5%] items-center gap-16 bg-background relative overflow-hidden transition-colors duration-300">

      {/* Left side text */}
      <div className="flex-1 flex flex-col gap-8 z-10 text-center lg:text-left pt-10 lg:pt-0">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-text-primary">
          Experience The Authentic Taste Of <br className="hidden sm:block" />
          <span className="text-primary text-5xl sm:text-6xl lg:text-7xl font-black mt-2 inline-block drop-shadow-sm">Madugula Halwa</span>
        </h1>
        <p className="text-lg sm:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto lg:mx-0">
          Traditional handcrafted sweetness made with pure ingredients, preserving the original Madugula recipe for over a decade.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-2">
          <Link to="/products">
            <ThemeButton variant="primary">Order Now</ThemeButton>
          </Link>
          <a href="#about">
            <ThemeButton variant="secondary">Our Story</ThemeButton>
          </a>
        </div>

        <div className="flex flex-wrap gap-6 sm:gap-10 justify-center lg:justify-start mt-8 pt-8 border-t border-primary/10">
          <div className="flex flex-col gap-1">
            <span className="text-2xl sm:text-3xl font-bold text-text-primary">25+</span>
            <span className="text-sm text-text-secondary">Years Experience</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl sm:text-3xl font-bold text-text-primary">1,00,000+</span>
            <span className="text-sm text-text-secondary">Orders Delivered</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl sm:text-3xl font-bold text-text-primary">100%</span>
            <span className="text-sm text-text-secondary">Quality Ingredients</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-2xl sm:text-3xl font-bold text-text-primary">4.9★</span>
            <span className="text-sm text-text-secondary">Customer Rating</span>
          </div>
        </div>
      </div>

      {/* Right side carousel */}
      <div className="flex-1 h-[600px] relative flex justify-center items-center w-full">
        <div className="w-full max-w-[500px] h-[550px] rounded-[var(--radius)] overflow-hidden relative shadow-medium border border-primary/20 bg-card/80 backdrop-blur-md">

          <div
            className="flex h-full w-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {images.map((img, index) => (
              <img
                key={index}
                src={img.src}
                alt={img.alt}
                fetchpriority={index === 0 ? 'high' : undefined}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover shrink-0"
              />
            ))}
          </div>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-primary w-6' : 'bg-white/70 hover:bg-white'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Floating decorative elements */}
        <div className="absolute w-5 h-5 rounded-full bg-primary/60 animate-float z-0 top-[10%] left-[10%]" style={{ animationDelay: '0s' }}></div>
        <div className="absolute w-4 h-4 rounded-full bg-primary/60 animate-float z-0 bottom-[20%] -right-2 lg:-right-6" style={{ animationDelay: '2s' }}></div>
        <div className="absolute w-6 h-6 rounded-full bg-primary/60 animate-float z-0 top-[40%] -left-4 lg:-left-10" style={{ animationDelay: '4s' }}></div>
      </div>
    </section>
  );
};

export default Hero;
