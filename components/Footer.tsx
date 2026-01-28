
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-yellow-brand text-black py-24 px-6 border-t-4 border-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-2">
            <div className="bg-black text-white px-4 py-2 text-5xl font-heading inline-block mb-8 skew-x-[-10deg] neo-shadow-sm">
              RAP®
            </div>
            <p className="font-black text-sm uppercase tracking-widest mb-10">
              STAY UP. STAY BOLD. STAY RAP.
            </p>
            <div className="flex max-w-md neo-border neo-shadow bg-white overflow-hidden">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-transparent p-4 font-black text-xs outline-none flex-grow tracking-widest"
              />
              <button className="bg-black text-white px-8 py-4 font-black text-xs uppercase tracking-widest hover:bg-pink-brand transition-all border-l-4 border-black">
                JOIN
              </button>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-heading text-xl mb-4 underline underline-offset-8">MENU</h4>
            {['FLAVORS', 'OUR STORY', 'MERCH', 'CAREERS'].map(link => (
              <a key={link} href="#" className="font-black text-xs hover:translate-x-2 transition-transform">{link}</a>
            ))}
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-heading text-xl mb-4 underline underline-offset-8">SOCIAL</h4>
            {['INSTAGRAM', 'TIKTOK', 'TWITTER', 'DISCORD'].map(link => (
              <a key={link} href="#" className="font-black text-xs hover:translate-x-2 transition-transform">{link}</a>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-t-4 border-black pt-10 gap-6">
          <div className="text-xs font-black uppercase tracking-[0.2em]">
            © 2024 RAP SODA INC. / ALL RIGHTS RESERVED
          </div>
          <div className="flex gap-10 text-xs font-black uppercase tracking-[0.2em]">
            <a href="#">LEGAL</a>
            <a href="#">PRIVACY</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
