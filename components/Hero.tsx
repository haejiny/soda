
import React from 'react';
import SplineBackground from './SplineBackground';

const Hero: React.FC = () => {
  const valueProps = [
    { title: 'ZERO ADDED SUGAR', desc: 'Just the fruit, nothing else.' },
    { title: '100% ORGANIC', desc: 'No chemicals, just vibes.' },
    { title: 'NATURAL ENERGY', desc: 'Powered by plants, not labs.' },
    { title: 'MADE WITH LOVE', desc: 'And a bit of obsession.' }
  ];

  return (
    <section className="relative pt-24">
      {/* Top Banner Row */}
      <div className="bg-yellow-brand border-b-4 border-black py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueProps.map((prop, idx) => (
            <div key={idx} className="bg-white neo-border neo-shadow p-6 flex flex-col justify-between min-h-[160px]">
              <h3 className="text-2xl font-heading leading-none mb-4">{prop.title}</h3>
              <div className="flex items-start gap-3">
                <div className="w-1 h-6 bg-black"></div>
                <p className="font-bold text-xs text-gray-600 tracking-wider uppercase">{prop.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Background Text Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
           <span className="text-[20vw] font-black italic">RAP SODA</span>
        </div>
      </div>

      <div className="relative h-[60vh] flex items-center justify-center bg-white">
        <SplineBackground />
        <div className="relative z-10 text-center pointer-events-none">
           <h1 className="text-[12vw] font-heading leading-none tracking-tighter drop-shadow-[8px_8px_0px_#EAFF00]">
             POPPING
           </h1>
        </div>
      </div>
    </section>
  );
};

export default Hero;
