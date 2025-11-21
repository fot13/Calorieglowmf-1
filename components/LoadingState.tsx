import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

const MESSAGES = [
  "Crunching the numbers...",
  "Identifying snacks...",
  "Calculating vibes...",
  "Consulting the nutrition wizard...",
  "Scanning for flavor...",
];

const LoadingState: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-12 animate-in fade-in duration-500">
      <div className="relative">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center animate-pulse">
            <Loader2 className="w-8 h-8 text-purple-600 animate-spin" />
        </div>
      </div>
      <p className="mt-6 text-lg font-medium text-gray-800 text-center px-4 min-h-[28px]">
        {MESSAGES[messageIndex]}
      </p>
    </div>
  );
};

export default LoadingState;
