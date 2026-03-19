import React, { useEffect } from 'react';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import HelpAreas from '../components/sections/HelpAreas';
import Testimonials from '../components/sections/Testimonials';
import BlogPreview from '../components/sections/BlogPreview';
import Location from '../components/sections/Location';
import FAQ from '../components/sections/FAQ';
import Contact from '../components/sections/Contact';

const Home = () => {
  // Ensure we scroll to top on mount unless there's a hash in the URL
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="overflow-hidden">
      <Hero />
      <Services />
      <HelpAreas />
      <Testimonials />
      <Location />
      <BlogPreview />
      <FAQ />
      <Contact />
    </div>
  );
};

export default Home;
