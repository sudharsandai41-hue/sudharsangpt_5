
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import PromptOutput from './components/PromptOutput';
import type { StructuredPrompt } from './types';
import { generateStructuredPrompt } from './services/geminiService';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [structuredPrompt, setStructuredPrompt] = useState<StructuredPrompt | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePrompt = useCallback(async () => {
    if (!userInput.trim()) {
      setError('Please enter a prompt idea.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setStructuredPrompt(null);

    try {
      const result = await generateStructuredPrompt(userInput);
      setStructuredPrompt(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [userInput]);

  return (
    <div className="min-h-screen bg-gray-50 text-dark-gray font-sans">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />
        <main>
          <PromptInput 
            userInput={userInput}
            setUserInput={setUserInput}
            onSubmit={handleGeneratePrompt}
            isLoading={isLoading}
          />
          <PromptOutput 
            structuredPrompt={structuredPrompt}
            isLoading={isLoading}
            error={error}
          />
        </main>
      </div>
    </div>
  );
};

export default App;
