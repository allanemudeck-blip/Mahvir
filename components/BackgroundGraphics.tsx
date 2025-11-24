import React from 'react';

export const BackgroundGraphics: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Soft gradient blobs */}
      <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-100/50 blur-3xl" />
      <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-cyan-50/50 blur-3xl" />
      <div className="absolute -bottom-[10%] left-[20%] w-[60%] h-[40%] rounded-full bg-blue-50/50 blur-3xl" />

      {/* Abstract Medical Shapes */}
      <svg className="absolute top-20 right-20 w-64 h-64 text-blue-50 opacity-60" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path fill="currentColor" d="M45.7,-76.3C58.9,-69.3,69.1,-55.6,76.3,-41.2C83.5,-26.8,87.6,-11.6,85.7,2.8C83.8,17.2,75.9,30.8,66.3,42.5C56.7,54.2,45.4,64,32.9,69.5C20.4,75,6.7,76.2,-6.1,74.1C-18.8,72,-30.6,66.6,-41.2,58.3C-51.8,50,-61.2,38.8,-68.5,26.1C-75.8,13.4,-81,-0.8,-78.3,-13.6C-75.6,-26.4,-65,-37.8,-53.4,-45.4C-41.8,-53,-29.2,-56.8,-17.1,-59.4C-5,-62,5.5,-63.4,17.1,-63.4C28.7,-63.4,41.4,-62,45.7,-76.3Z" transform="translate(100 100)" />
      </svg>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-soft-light"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
    </div>
  );
};