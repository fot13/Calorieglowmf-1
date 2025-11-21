import React from 'react';
import { Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenAbout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenAbout }) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 sticky top-0 z-10 bg-[#FDF8F6]/80 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <div className="bg-gradient-to-br from-purple-400 to-pink-400 p-2 rounded-xl text-white shadow-md">
          <Sparkles size={20} fill="currentColor" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900">
          CaloriGlow
        </h1>
      </div>
      <button
        onClick={onOpenAbout}
        className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors px-3 py-2 rounded-full hover:bg-gray-100"
      >
        About
      </button>
    </header>
  );
};

export default Header;
