import React from 'react';
import { X } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[32px] p-8 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200 relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
        >
          <X size={20} className="text-gray-600" />
        </button>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-4">CaloriGlow ✨</h3>
        <div className="space-y-4 text-gray-600">
          <p>
            Designed for vibes and estimates. This app uses Google Gemini 2.5 Flash Multimodal to analyze your food photos instantly.
          </p>
          <p>
            We don't use external nutrition databases, just pure AI reasoning.
          </p>
          <div className="bg-purple-50 p-4 rounded-2xl">
            <p className="text-xs font-semibold text-purple-700 uppercase tracking-wider mb-2">Disclaimer</p>
            <p className="text-sm text-purple-900">
              Results are estimates only. Please do not use this for medical purposes or strict dietary requirements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;
