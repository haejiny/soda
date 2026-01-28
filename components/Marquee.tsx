
import React from 'react';

const Marquee: React.FC = () => {
  const content = "FRESH • VIBRANT • ELECTRIC • SUGARY • BOLD • ";
  
  return (
    <div className="bg-[#0055FF] border-y-4 border-black py-4 overflow-hidden whitespace-nowrap">
      <div className="inline-block animate-marquee">
        <span className="text-white text-4xl font-heading mx-4">{content}</span>
        <span className="text-white text-4xl font-heading mx-4">{content}</span>
        <span className="text-white text-4xl font-heading mx-4">{content}</span>
        <span className="text-white text-4xl font-heading mx-4">{content}</span>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Marquee;
