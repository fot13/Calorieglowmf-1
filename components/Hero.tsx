import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="text-center px-6 py-8 space-y-3">
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
        Snap your meal,<br />
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
          get the cals ✨
        </span>
      </h2>
      <p className="text-gray-500 max-w-sm mx-auto text-base md:text-lg font-medium">
        Upload a pic and let AI guess the calories & macros — no judgment, just vibes.
      </p>
    </div>
  );
};

export default Hero;
