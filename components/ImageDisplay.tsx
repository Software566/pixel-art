
import React from 'react';
import { GenerationStatus } from '../types';

interface ImageDisplayProps {
  status: GenerationStatus;
  imageUrl: string | null;
  error: string | null;
}

const Placeholder: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 text-center p-4">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mb-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
    <p className="text-lg">Your art will appear here</p>
    <p className="text-sm mt-2">Enter a prompt to begin</p>
  </div>
);

const LoadingIndicator: React.FC = () => (
    <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
        <div className="w-16 h-16 border-4 border-dashed border-cyan-400 rounded-full animate-spin"></div>
        <p className="mt-4 text-lg tracking-wider">Generating...</p>
    </div>
);

const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
    <div className="w-full h-full flex flex-col items-center justify-center text-red-400 text-center p-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-lg">An Error Occurred</p>
        <p className="text-xs sm:text-sm mt-2 bg-red-900/50 px-2 py-1 max-w-full overflow-x-auto">{message}</p>
    </div>
);

const ImageDisplay: React.FC<ImageDisplayProps> = ({ status, imageUrl, error }) => {
  const renderContent = () => {
    switch (status) {
      case GenerationStatus.LOADING:
        return <LoadingIndicator />;
      case GenerationStatus.ERROR:
        return <ErrorMessage message={error || 'Unknown error'} />;
      case GenerationStatus.SUCCESS:
        if (imageUrl) {
          return <img src={imageUrl} alt="Generated pixel art" className="w-full h-full object-contain pixelated" />;
        }
        return <ErrorMessage message="Image generation succeeded but no image URL was found." />;
      case GenerationStatus.IDLE:
      default:
        return <Placeholder />;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto aspect-square mt-8 bg-gray-800/50 border-4 border-cyan-500 shadow-lg shadow-cyan-500/20 flex items-center justify-center">
      {renderContent()}
    </div>
  );
};

export default ImageDisplay;
