
import React from 'react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-0">
      <div className="bg-pink-brand border-b-4 border-black px-8 py-6 flex justify-between items-center">
        <div className="flex items-center gap-12">
          <div className="bg-black text-white px-4 py-2 text-3xl font-heading skew-x-[-10deg] neo-shadow-sm">
            RAP®
          </div>
          
          <div className="hidden lg:flex gap-10 font-black text-sm tracking-widest">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label} 
                href={item.href} 
                className="hover:underline transition-all underline-offset-4"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="bg-blue-brand text-white neo-border neo-shadow-sm px-6 py-3 font-black text-xs flex items-center gap-2 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            CART (0)
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
