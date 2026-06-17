import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Products from '../components/Products';
import WhyChooseUs from '../components/WhyChooseUs';
import BrandPartners from '../components/BrandPartners';
import Industries from '../components/Industries';
import Testimonials from '../components/Testimonials';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { Toaster } from '../components/ui/sonner';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Products />
      <WhyChooseUs />
      <BrandPartners />
      <Industries />
      <Testimonials />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
      <Toaster />
    </div>
  );
};

export default Home;
