import React from 'react';
import { ArrowRight, Film } from 'lucide-react';
import { SOCIAL_LINKS } from '../utils/allContacts';
import { ThemeCard } from './ui/ThemeComponents';
import { InstagramIcon } from './ui/SocialIcons';

const VideoShorts = () => {

  // Add your Instagram Reel links or YouTube links manually here
  const videoList = [
    // {
    //   id: 1,
    //   type: "instagram",
    //   url: "https://www.instagram.com/reel/DYoT7f8IEdB/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    //   title: "Traditional Preparation Process",
    //   desc: "Watch how we extract pure wheat milk and slow-cook our Halwa over wood fire."
    // },



    // store 
    {
      id: 1,
      type: "instagram",
      url: "https://www.instagram.com/reel/DYoT7f8IEdB/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Our First Store Opening",
      desc: "A proud milestone in our journey — welcoming customers to the very first Sri Manikanta's Original Madugula Halwa store with tradition, happiness, and authentic taste."
    },
    // reviews 
    {
      id: 2,
      type: "instagram",
      url: "https://www.instagram.com/reel/DYBReDcvJ6b/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Customer Reviews & Love",
      desc: "The smiles and positive feedback from our customers inspire us every day to continue serving authentic Madugula Halwa with the same traditional taste."
    },
     // offers 
    {
      id: 6,
      type: "instagram",
      url: "https://www.instagram.com/reel/DXBLnNKjz2C/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Special Offers & Combos",
      desc: "Enjoy exciting festive offers, family combo packs, and special discounts on authentic Sri Manikanta's Original Madugula Halwa for a sweeter celebration."
    },
    // halwa van 
    {
      id: 3,
      type: "instagram",
      url: "https://www.instagram.com/reel/DYGWjhpP708/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Halwa Delivery Van",
      desc: "Our dedicated Halwa van helps us deliver fresh and authentic Madugula Halwa quickly across different locations with care and tradition."
    },
    //  bellam halwa 
    {
      id: 4,
      type: "instagram",
      url: "https://www.instagram.com/reel/DWnnHW8jyhM/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Authentic Halwa Preparation",
      desc: "Every batch of our Madugula Halwa is carefully prepared using traditional methods, slow cooking, pure ingredients, and generations of authentic craftsmanship."
    },
    // fake sellers 
    {
      id: 5,
      type: "instagram",
      url: "https://www.instagram.com/reel/DWkcdePCLQk/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Beware of Fake Sellers",
      desc: "We request our customers to purchase only from official Sri Manikanta's Original Madugula Halwa stores and verified pages to enjoy the true authentic taste and quality."
    },
   
  ];

  // Helper function to format Instagram URLs to standard embed format
  const getEmbedUrl = (url, type) => {
    if (type === "instagram") {
      try {
        const urlObj = new URL(url);
        urlObj.search = ''; // Remove query parameters
        let pathname = urlObj.pathname;
        if (!pathname.endsWith('/')) pathname += '/';
        if (!pathname.endsWith('embed/')) pathname += 'embed/';
        urlObj.pathname = pathname;
        return urlObj.toString();
      } catch (e) {
        return url;
      }
    }
    return url;
  };

  return (
    <section className="py-1 px-[5%] bg-background relative overflow-hidden transition-colors duration-300">

      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/parchment.png')] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-primary">
              <Film size={22} className="animate-pulse" />
              <span className="uppercase tracking-[0.2em] font-bold text-sm">
                Visual Journey
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-text-primary leading-tight">
              Halwa Stories & Shorts
            </h2>

            <p className="text-text-secondary text-sm md:text-base max-w-2xl">
              Watch our heritage preparation videos, customer reviews, and kitchen moments.
            </p>
          </div>
        </div>

        {/* Scroll Container */}
        <div className="relative group">

          <div className="flex overflow-x-auto gap-6 pb-6 pt-2 scroll-smooth snap-x snap-mandatory scrollbar-thin scrollbar-thumb-primary/30 scrollbar-track-transparent">

            {/* Video Cards */}
            {videoList.map((video) => (

              <ThemeCard
                key={video.id}
                className="flex-shrink-0 w-[280px] sm:w-[320px] overflow-hidden snap-start flex flex-col h-[520px] border border-primary/10 hover:border-primary/30"
                hover={true}
              >

                {/* Media Section */}
                <div className="relative flex-grow bg-black">

                  <iframe
                    className="w-full h-full object-cover"
                    src={getEmbedUrl(video.url, video.type)}
                    title={video.title}
                    frameBorder="0"
                    scrolling="no"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>

                  {/* Top Gradient */}
                  <div className="absolute top-0 inset-x-0 h-12 bg-gradient-to-b from-black/50 to-transparent pointer-events-none"></div>

                </div>

                {/* Bottom Content */}
                <div className="p-5 space-y-2 bg-card select-none">

                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block"></span>

                    <h3 className="font-bold text-[#3E2723] text-base line-clamp-1">
                      {video.title}
                    </h3>
                  </div>

                  <p className="text-xs text-[#8D6E63] leading-relaxed line-clamp-2">
                    {video.desc}
                  </p>

                </div>

              </ThemeCard>

            ))}

            {/* Instagram Main Page Card */}
            <a
              href={SOCIAL_LINKS.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 w-[280px] sm:w-[320px] snap-start h-[520px] group/insta"
            >

              <ThemeCard
                className="w-full h-full flex flex-col justify-between items-center text-center p-8 bg-gradient-to-b from-secondary to-[#2C1A17] border border-primary/20 relative overflow-hidden group-hover/insta:border-primary/60 transition-all duration-300"
                hover={true}
              >

                {/* Decorative Circles */}
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full border border-primary/10 pointer-events-none"></div>

                <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full border border-primary/10 pointer-events-none"></div>

                {/* Top */}
                <div className="space-y-4 pt-12 relative z-10 w-full flex flex-col items-center">

                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center shadow-md">
                    <InstagramIcon size={38} className="text-white" />
                  </div>

                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                    Follow Our Instagram
                  </span>

                </div>

                {/* Middle */}
                <div className="space-y-3 relative z-10 px-2">

                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    Want to see more?
                  </h3>

                  <p className="text-sm text-primary font-medium tracking-wide">
                    More videos, click this link!
                  </p>

                  <p className="text-xs text-stone-400 leading-relaxed">
                    Watch our viral recipe reels, customer packaging stories, and interactive updates.
                  </p>

                </div>

                {/* Bottom Button */}
                <div className="w-full relative z-10 pb-4">

                  <div className="flex items-center justify-center gap-2 text-white font-bold bg-primary text-[#3E2723] py-3 px-4 rounded-[var(--radius)] shadow-soft hover:opacity-90 transition-all duration-300">

                    <span>Visit Instagram Page</span>

                    <ArrowRight
                      size={18}
                      className="group-hover/insta:translate-x-1.5 transition-transform"
                    />

                  </div>

                </div>

              </ThemeCard>

            </a>

          </div>

          {/* Right Gradient */}
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-background to-transparent pointer-events-none z-10 hidden md:block"></div>

        </div>

      </div>

    </section>
  );
};

export default VideoShorts;
