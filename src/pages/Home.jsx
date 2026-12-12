import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import Products from '../components/Products';
import Categories from '../components/Categories';
import Founder from '../components/Founder';
import Testimonials from '../components/Testimonials';
import JourneyTeaser from '../components/JourneyTeaser';
import PromoBanner from '../components/promoBanners/PromoBanner';
import HeadingBanner from '../components/promoBanners/HeadingBanner';
import VideoShorts from '../components/VideoShorts';
import CatOne from '../components/CatOne';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Sri Manikanta's Original Madugula Halwa | Buy Authentic Halwa Online</title>
        <meta name="description" content="Order authentic Madugula Halwa online from Sri Manikanta's Original Madugula Halwa. Fresh homemade Andhra sweet made with pure ghee and premium dry fruits with free delivery across India." />
        <link rel="canonical" href="https://madugulahalwa.in/" />
      </Helmet>
      <HeadingBanner />
      {/* Hide on mobile, show on md and above */}

      <div className="hidden md:block">
        <Hero />
      </div>
      {/* <Hero />  */}
      <Products />
      <CatOne/>
      {/* <Categories /> */}
      <Founder isTruncated={true} />
      <JourneyTeaser />
      <Testimonials />
      <VideoShorts />
      <PromoBanner />

    </>
  );
};

export default Home;
