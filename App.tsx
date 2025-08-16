
import React, { useState, useCallback } from 'react';
import { GenerationStatus } from './types';
import { generatePixelArt } from './services/geminiService';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import ImageDisplay from './components/ImageDisplay';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      setStatus(GenerationStatus.ERROR);
      return;
    }

    setStatus(GenerationStatus.LOADING);
    setImageUrl(null);
    setError(null);

    try {
      const base64Image = await generatePixelArt(prompt);
      const url = `data:image/png;base64,${base64Image}`;
      setImageUrl(url);
      setStatus(GenerationStatus.SUCCESS);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setError(errorMessage);
      setStatus(GenerationStatus.ERROR);
    }
  }, [prompt]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8 selection:bg-purple-500 selection:text-white">
      <div className="container mx-auto max-w-4xl">
        <Header />
        <main className="mt-8">
          <PromptForm
            prompt={prompt}
            setPrompt={setPrompt}
            handleSubmit={handleSubmit}
            status={status}
          />
          <ImageDisplay
            status={status}
            imageUrl={imageUrl}
            error={error}
          />
        </main>
        <footer className="text-center text-gray-500 text-xs mt-12 pb-4">
          <p>&copy; {new Date().getFullYear()} Pixel Art Generator. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
