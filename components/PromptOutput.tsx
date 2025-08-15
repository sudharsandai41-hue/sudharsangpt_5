
import React, { useState, useEffect } from 'react';
import type { StructuredPrompt } from '../types';

interface PromptOutputProps {
  structuredPrompt: StructuredPrompt | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-dark-gray"></div>
        <p className="text-lg text-dark-gray">Analyzing your idea...</p>
    </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
        <strong className="font-bold">Error: </strong>
        <span className="block sm:inline">{message}</span>
    </div>
);

const PromptSection: React.FC<{ title: string; content: string }> = ({ title, content }) => (
    <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 border-b-2 border-dark-beige pb-2">
            {title}
        </h3>
        <pre className="bg-gray-100 p-4 rounded-md text-gray-700 whitespace-pre-wrap font-sans text-sm leading-relaxed">
            <code>{content}</code>
        </pre>
    </div>
);

const PromptOutput: React.FC<PromptOutputProps> = ({ structuredPrompt, isLoading, error }) => {
    const [copyButtonText, setCopyButtonText] = useState('Copy Prompt');

    useEffect(() => {
      if (copyButtonText === 'Copied!') {
        const timer = setTimeout(() => setCopyButtonText('Copy Prompt'), 2000);
        return () => clearTimeout(timer);
      }
    }, [copyButtonText]);

    const handleCopy = () => {
        if (!structuredPrompt) return;

        const fullPromptText = Object.entries(structuredPrompt)
            .map(([key, value]) => `### ${key.charAt(0).toUpperCase() + key.slice(1)}\n${value}`)
            .join('\n\n');
        
        navigator.clipboard.writeText(fullPromptText).then(() => {
            setCopyButtonText('Copied!');
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            setCopyButtonText('Failed to copy');
        });
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <ErrorDisplay message={error} />;
    }

    if (!structuredPrompt) {
        return (
          <div className="text-center p-8 bg-white rounded-lg shadow-md border border-gray-200">
            <p className="text-gray-500">Your structured prompt will appear here.</p>
          </div>
        );
    }
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 relative">
          <button 
            onClick={handleCopy}
            className="absolute top-4 right-4 bg-light-gray hover:bg-dark-beige text-dark-gray font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
          >
            {copyButtonText}
          </button>
            <PromptSection title="Role" content={structuredPrompt.role} />
            <PromptSection title="Task" content={structuredPrompt.task} />
            <PromptSection title="Context" content={structuredPrompt.context} />
            <PromptSection title="Reasoning" content={structuredPrompt.reasoning} />
            <PromptSection title="Output Format" content={structuredPrompt.outputFormat} />
            <PromptSection title="Stop Conditions" content={structuredPrompt.stopConditions} />
        </div>
    );
};

export default PromptOutput;
