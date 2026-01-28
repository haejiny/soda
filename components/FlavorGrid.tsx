
import React from 'react';
import { FLAVORS } from '../constants';

const FlavorGrid: React.FC = () => {
  return (
    <section id="flavors" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-24">
        <h2 className="text-6xl md:text-[8rem] font-heading tracking-tighter inline-flex flex-wrap justify-center gap-x-6 items-baseline leading-none">
          PICK YOUR <span className="pick-your-poison-highlight">POISON</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {FLAVORS.map((flavor) => (
          <div key={flavor.id} className="group relative">
            <div className={`neo-border neo-shadow p-4 ${flavor.bgColor} relative min-h-[500px] flex flex-col`}>
              {/* Card Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col gap-2">
                   <div className="bg-black text-white px-2 py-1 text-[10px] font-black uppercase tracking-widest neo-border-sm self-start">
                     VOL.{flavor.id}
                   </div>
                   <div className="bg-white text-black px-2 py-1 text-[10px] font-black uppercase tracking-widest neo-border-sm self-start">
                     IN STOCK
                   </div>
                </div>
                <div className="bg-white neo-border-sm p-2 group-hover:bg-black group-hover:text-white transition-all cursor-pointer">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </div>
              </div>

              {/* Card Image Area */}
              <div className="flex-grow flex items-center justify-center p-8">
                 <img 
                   src={flavor.image} 
                   alt={flavor.name} 
                   className="w-full h-full object-cover neo-border mix-blend-multiply opacity-80"
                 />
              </div>

              {/* Card Footer Text */}
              <div className="mt-6">
                <h3 className="text-3xl font-heading mb-2 text-white drop-shadow-[2px_2px_0px_#000]">{flavor.name}</h3>
                <p className="bg-white text-[10px] font-black p-2 neo-border-sm uppercase tracking-tighter">
                   {flavor.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FlavorGrid;
