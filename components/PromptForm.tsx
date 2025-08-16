
import React from 'react';
import { GenerationStatus } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface PromptFormProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  status: GenerationStatus;
}

const PromptForm: React.FC<PromptFormProps> = ({ prompt, setPrompt, handleSubmit, status }) => {
  const isLoading = status === GenerationStatus.LOADING;

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-4">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., a cybernetic cat in a neon city"
          rows={2}
          className="flex-grow bg-gray-800 text-white border-2 border-purple-500 focus:border-cyan-400 focus:ring-0 focus:outline-none p-4 text-base sm:text-lg resize-none placeholder-gray-500 transition-colors"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 sm:px-8 py-4 bg-purple-600 text-white text-base sm:text-lg hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed border-b-4 border-purple-800 hover:border-purple-900 active:border-b-0 active:mt-1 flex items-center justify-center transition-all duration-150"
        >
          {isLoading ? <LoadingSpinner /> : 'Generate'}
        </button>
      </div>
    </form>
  );
};

export default PromptForm;
