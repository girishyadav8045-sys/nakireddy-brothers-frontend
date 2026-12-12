import React, { useEffect, useState } from 'react';

const HeadingBanner = () => {
    const originalSlides = [
        {
            type: 'image',
            src: 'https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/brandname.webp',
        },
        {
            type: 'image',
            src: 'https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/tenoff.webp', 
        },
        {
            type: 'image',
            src: 'https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/internationorders.webp',
        },
        {
            type: 'image',
            src: 'https://nakireddy-brothers-2.s3.ap-south-1.amazonaws.com/app_images/freedelivery.webp',
        },
    ];

    // duplicate first slide at end
    const slides = [...originalSlides, originalSlides[0]];

    const [current, setCurrent] = useState(0);
    const [transition, setTransition] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => prev + 1);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    // smooth infinite loop
    useEffect(() => {
        if (current === slides.length - 1) {
            setTimeout(() => {
                setTransition(false);
                setCurrent(0);

                setTimeout(() => {
                    setTransition(true);
                }, 50);
            }, 700);
        }
    }, [current, slides.length]);

    return (
        <section className="w-full py-4 px-2 sm:px-4 md:px-6">
            <div className="w-full rounded-[var(--radius)] overflow-hidden">
                <div
                    className={`flex ${
                        transition
                            ? 'transition-transform duration-700 ease-in-out'
                            : ''
                    }`}
                    style={{
                        transform: `translateX(-${current * 100}%)`,
                    }}
                >
                    {slides.map((slide, index) => (
                        <div
                            key={index}
                            className="w-full flex-shrink-0"
                        >
                            <img
                                src={slide.src}
                                alt="Banner"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeadingBanner;