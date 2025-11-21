import React, { useState } from 'react';
import { analyzeImageWithGemini } from './services/geminiService';
import { AppState, AnalysisResult } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import ImageUploader from './components/ImageUploader';
import LoadingState from './components/LoadingState';
import ResultCard from './components/ResultCard';
import AboutModal from './components/AboutModal';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setError(null);
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    setAppState(AppState.IDLE);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      setError("Please upload a meal photo first.");
      return;
    }

    setAppState(AppState.ANALYZING);
    setError(null);

    try {
      const analysis = await analyzeImageWithGemini(selectedImage);
      
      if (!analysis.is_food_image) {
        setError("That doesn't look like food! Try a clearer photo.");
        setAppState(AppState.ERROR);
        return;
      }

      setResult(analysis);
      setAppState(AppState.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Oops! The AI got confused. Check your connection and try again.");
      setAppState(AppState.ERROR);
    }
  };

  const handleRetry = () => {
    setAppState(AppState.IDLE);
    setSelectedImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen pb-12">
      <Header onOpenAbout={() => setIsAboutOpen(true)} />
      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

      <main className="max-w-2xl mx-auto px-4 pt-4">
        {/* Flow Control */}
        
        {appState === AppState.IDLE && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Hero />
            <div className="mt-8 space-y-8">
              <ImageUploader 
                onImageSelect={handleImageSelect} 
                selectedImage={selectedImage}
                onClear={handleClearImage}
                isLoading={false}
              />

              <div className="text-center">
                <button
                  onClick={handleAnalyze}
                  disabled={!selectedImage}
                  className={`
                    px-8 py-4 rounded-full text-lg font-bold tracking-wide shadow-lg transition-all duration-300
                    ${selectedImage 
                      ? 'bg-gray-900 text-white hover:scale-105 hover:shadow-xl hover:bg-black' 
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }
                  `}
                >
                  Analyze my meal 🪄
                </button>
              </div>
            </div>
          </div>
        )}

        {appState === AppState.ANALYZING && (
           <div className="mt-8">
             <ImageUploader 
                onImageSelect={() => {}} 
                selectedImage={selectedImage}
                onClear={() => {}}
                isLoading={true}
              />
             <LoadingState />
           </div>
        )}

        {appState === AppState.SUCCESS && result && (
          <ResultCard result={result} onRetry={handleRetry} />
        )}

        {appState === AppState.ERROR && (
          <div className="mt-12 animate-in shake duration-300">
             {/* Show the image again so they know what failed */}
             <div className="opacity-50 grayscale mb-8 pointer-events-none">
                <ImageUploader 
                  onImageSelect={() => {}} 
                  selectedImage={selectedImage}
                  onClear={() => {}}
                  isLoading={false}
                />
             </div>
             
             <div className="bg-red-50 border border-red-100 rounded-[32px] p-8 text-center max-w-md mx-auto shadow-lg">
               <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
                 <AlertCircle size={24} />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">Bummer!</h3>
               <p className="text-gray-600 mb-6">{error || "Something went wrong."}</p>
               <button 
                  onClick={handleRetry}
                  className="px-6 py-3 bg-white text-gray-900 border border-gray-200 rounded-full font-semibold hover:bg-gray-50 transition-colors"
               >
                 Try Again
               </button>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
