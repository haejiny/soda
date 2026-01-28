
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FlavorGrid from './components/FlavorGrid';
import Marquee from './components/Marquee';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Marquee />
      
      {/* Simple Text Section */}
      <section id="about" className="py-32 px-6 bg-black text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-8xl font-heading mb-8">BETTER THAN<br/><span className="text-yellow-brand">YOUR EX.</span></h2>
          <p className="text-xl font-black uppercase tracking-widest leading-relaxed">
            Sourced from the future. Bottled for the bold. RAP is the only soda that actually hits different. No fluff, no fillers, just liquid energy.
          </p>
        </div>
      </section>

      <FlavorGrid />
      
      <section className="bg-blue-brand py-24 border-y-4 border-black">
        <div className="flex overflow-hidden whitespace-nowrap">
           <div className="text-8xl font-heading text-white animate-marquee">
              POP IT POP IT POP IT POP IT POP IT POP IT POP IT POP IT POP IT POP IT POP IT POP IT POP IT 
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default App;
