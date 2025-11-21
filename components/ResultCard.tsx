import React from 'react';
import { AnalysisResult, FoodItem } from '../types';
import { PieChart, Activity, Utensils, Info } from 'lucide-react';

interface ResultCardProps {
  result: AnalysisResult;
  onRetry: () => void;
}

const MacroPill: React.FC<{ label: string; value: number; unit: string; color: string }> = ({ label, value, unit, color }) => (
  <div className={`flex flex-col items-center p-3 bg-${color}-50 rounded-2xl flex-1`}>
    <span className={`text-xs font-bold uppercase tracking-wider text-${color}-600 mb-1`}>{label}</span>
    <span className="text-lg font-bold text-gray-900">{value}{unit}</span>
  </div>
);

const FoodRow: React.FC<{ item: FoodItem }> = ({ item }) => (
  <div className="flex justify-between items-start py-3 border-b border-gray-100 last:border-0">
    <div>
      <p className="font-medium text-gray-900">{item.name}</p>
      <p className="text-xs text-gray-500">{item.estimated_portion}</p>
    </div>
    <div className="text-right">
      <p className="font-semibold text-gray-900">{item.calories} kcal</p>
      <p className="text-xs text-gray-400">
        P:{item.protein_g} C:{item.carbs_g} F:{item.fat_g}
      </p>
    </div>
  </div>
);

const ResultCard: React.FC<ResultCardProps> = ({ result, onRetry }) => {
  const isHighConfidence = result.confidence === 'high';
  
  return (
    <div className="w-full max-w-md mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-700">
      
      {/* Summary Card */}
      <div className="bg-white rounded-[32px] p-6 shadow-xl shadow-purple-100/50">
        <div className="text-center mb-6">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">Total Estimate</p>
          <div className="flex items-baseline justify-center gap-1">
             <h3 className="text-5xl font-extrabold text-gray-900 tracking-tight">
               {result.total_calories}
             </h3>
             <span className="text-xl text-gray-500 font-medium">kcal</span>
          </div>
          
          <div className="flex justify-center mt-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium
              ${isHighConfidence ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
              {isHighConfidence ? <SparklesIcon /> : <Info size={12} />}
              {result.confidence === 'high' ? 'High Confidence' : 'Low Confidence Estimate'}
            </span>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex flex-col items-center p-3 bg-blue-50 rounded-2xl flex-1">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">Protein</span>
            <span className="text-lg font-bold text-gray-900">{result.total_protein_g}g</span>
          </div>
          <div className="flex flex-col items-center p-3 bg-orange-50 rounded-2xl flex-1">
             <span className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">Carbs</span>
             <span className="text-lg font-bold text-gray-900">{result.total_carbs_g}g</span>
          </div>
          <div className="flex flex-col items-center p-3 bg-yellow-50 rounded-2xl flex-1">
             <span className="text-xs font-bold uppercase tracking-wider text-yellow-600 mb-1">Fat</span>
             <span className="text-lg font-bold text-gray-900">{result.total_fat_g}g</span>
          </div>
        </div>
      </div>

      {/* Details Card */}
      <div className="bg-white rounded-[32px] p-6 shadow-xl shadow-purple-100/50">
        <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Utensils size={18} className="text-purple-500" />
          Plate Breakdown
        </h4>
        <div className="space-y-1">
          {result.foods.map((food, idx) => (
            <FoodRow key={idx} item={food} />
          ))}
        </div>
        
        {result.notes && (
          <div className="mt-6 p-4 bg-gray-50 rounded-2xl text-sm text-gray-600 leading-relaxed">
            <span className="font-semibold text-gray-900">Note:</span> {result.notes}
          </div>
        )}
      </div>

      {/* Disclaimer & Reset */}
      <div className="space-y-4">
        <div className="p-4 border border-purple-100 rounded-2xl bg-purple-50/50 text-center">
            <p className="text-xs text-purple-400 leading-relaxed">
              These are AI-based estimates. Not medical or dietary advice.
            </p>
        </div>

        <button
          onClick={onRetry}
          className="w-full py-4 bg-gray-900 text-white rounded-full font-semibold text-lg shadow-lg hover:bg-black hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          Try Another Meal
        </button>
      </div>
    </div>
  );
};

const SparklesIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="currentColor"/>
  </svg>
);

export default ResultCard;
