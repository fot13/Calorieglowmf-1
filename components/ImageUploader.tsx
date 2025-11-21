import React, { useState, useRef } from 'react';
import { Upload, Camera, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  selectedImage: File | null;
  onClear: () => void;
  isLoading: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, selectedImage, onClear, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isLoading) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (isLoading) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (validateFile(file)) {
        onImageSelect(file);
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (validateFile(file)) {
        onImageSelect(file);
      }
    }
  };

  const validateFile = (file: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic'];
    if (validTypes.includes(file.type)) {
      return true;
    }
    alert("Please upload a JPG or PNG image.");
    return false;
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  if (selectedImage) {
    return (
      <div className="relative w-full max-w-md mx-auto aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group">
        <img
          src={URL.createObjectURL(selectedImage)}
          alt="Meal preview"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all" />
        {!isLoading && (
          <button
            onClick={onClear}
            className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-sm hover:bg-white transition-colors text-gray-700"
          >
            <X size={20} />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={`w-full max-w-md mx-auto aspect-[4/3] rounded-3xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center gap-4 cursor-pointer
        ${isDragging
          ? 'border-purple-500 bg-purple-50 scale-[1.02]'
          : 'border-gray-200 hover:border-purple-300 hover:bg-white bg-white/50'
        }
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={triggerFileSelect}
    >
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
        onChange={handleFileInput}
      />
      
      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-2">
        {isDragging ? <Upload size={32} /> : <Camera size={32} />}
      </div>
      
      <div className="text-center px-6">
        <p className="font-semibold text-gray-900">
          {isDragging ? 'Drop it like it\'s hot' : 'Drop your meal photo here'}
        </p>
        <p className="text-sm text-gray-500 mt-1">
          or click to browse gallery
        </p>
      </div>

      <div className="flex gap-3 mt-2">
         <span className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-500 font-medium">JPG</span>
         <span className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-500 font-medium">PNG</span>
      </div>
    </div>
  );
};

export default ImageUploader;
