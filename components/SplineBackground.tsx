
import React from 'react';

const SplineBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
      <iframe 
        src="https://my.spline.design/interactivecubes-mEMYoAB98J58jJ4xMj2Kj8DZ/" 
        frameBorder="0" 
        width="100%" 
        height="100%"
        className="scale-110 lg:scale-100"
      ></iframe>
    </div>
  );
};

export default SplineBackground;
