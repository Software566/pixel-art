
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6">
      <h1 className="text-3xl md:text-5xl text-center text-white drop-shadow-[0_4px_4px_rgba(168,85,247,0.3)]">
        <span className="text-purple-400">Pixel</span> Art Generator
      </h1>
      <p className="text-center text-gray-400 mt-4 text-sm tracking-widest">Powered by Imagen</p>
    </header>
  );
};

export default Header;
