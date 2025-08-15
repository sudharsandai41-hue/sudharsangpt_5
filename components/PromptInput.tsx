
import React from 'react';

interface PromptInputProps {
  userInput: string;
  setUserInput: (input: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ userInput, setUserInput, onSubmit, isLoading }) => {
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      onSubmit();
    }
  };

  return (
    <div className="bg-light-beige p-6 rounded-lg shadow-md mb-8">
      <label htmlFor="prompt-input" className="block text-lg font-semibold mb-3 text-gray-700">
        Enter your prompt idea
      </label>
      <textarea
        id="prompt-input"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="e.g., 'Create a workout plan for a beginner who wants to build muscle at home'"
        className="w-full p-3 h-36 border-2 bg-white border-dark-beige rounded-md focus:ring-2 focus:ring-dark-gray focus:border-dark-gray transition-shadow duration-200 resize-none placeholder-gray-400"
        disabled={isLoading}
      />
      <div className="mt-4 flex justify-end items-center">
         <p className="text-xs text-gray-500 mr-4">
          Tip: Use Cmd/Ctrl + Enter to submit
        </p>
        <button
          onClick={onSubmit}
          disabled={isLoading}
          className="bg-dark-gray text-white font-bold py-2 px-8 rounded-lg hover:bg-black transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dark-gray disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
        >
          {isLoading ? 'Generating...' : 'Generate'}
        </button>
      </div>
    </div>
  );
};

export default PromptInput;
